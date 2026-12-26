use base64::{engine::general_purpose::STANDARD, Engine};
use reqwest::{blocking::Client, redirect::Policy, Url};
use std::{io::Read, time::Duration};

fn permitted(url: &Url, redirected: bool) -> bool {
    if url.scheme() != "https"
        || url.port().is_some()
        || url.password().is_some()
        || !url.username().is_empty()
        || url.fragment().is_some()
    {
        return false;
    }
    match url.host_str().unwrap_or_default() {
        "openlibrary.org" => {
            url.path() == "/search.json"
                && url
                    .query_pairs()
                    .all(|(k, _)| matches!(k.as_ref(), "title" | "author" | "fields" | "limit"))
        }
        "covers.openlibrary.org" => {
            let p: Vec<_> = url.path().split('/').collect();
            matches!(p.as_slice(), ["","b","isbn"|"id",file] if file.strip_suffix("-L.jpg").is_some_and(|id| (1..=13).contains(&id.len()) && id.bytes().all(|b| b.is_ascii_digit())))
                && url.query() == Some("default=false")
        }
        host if redirected && (host == "archive.org" || host.ends_with(".archive.org")) => {
            url.path().starts_with("/download/") || url.path() == "/view_archive.php"
        }
        _ => false,
    }
}

fn retrieve(address: &str) -> Result<String, String> {
    let invalid = "Invalid cover request";
    if address.len() > 3600 {
        return Err(invalid.into());
    }
    let url = Url::parse(address).map_err(|_| invalid)?;
    if !permitted(&url, false) {
        return Err(invalid.into());
    }
    let image = url.host_str() == Some("covers.openlibrary.org");
    let client = Client::builder()
        .user_agent("LectorLibre/0.12.6 (https://github.com/darckartss19/lector-libre)")
        .timeout(Duration::from_secs(20))
        .referer(false)
        .redirect(Policy::custom(|attempt| {
            if attempt.previous().len() < 5 && permitted(attempt.url(), true) {
                attempt.follow()
            } else {
                attempt.stop()
            }
        }))
        .build()
        .map_err(|_| "Network unavailable")?;
    let response = client.get(url).send().map_err(|_| "Network unavailable")?;
    if response.status().as_u16() == 404 {
        return Ok(String::new());
    }
    if !response.status().is_success() {
        return Err("Provider unavailable".into());
    }
    let limit = if image { 5_000_000 } else { 256_000 };
    let mut data = Vec::new();
    response
        .take(limit + 1)
        .read_to_end(&mut data)
        .map_err(|_| invalid)?;
    if data.len() as u64 > limit {
        return Err(invalid.into());
    }
    if image {
        if !data.starts_with(b"\xff\xd8\xff") {
            return Err(invalid.into());
        }
        Ok(format!("data:image/jpeg;base64,{}", STANDARD.encode(data)))
    } else {
        String::from_utf8(data).map_err(|_| invalid.into())
    }
}

#[tauri::command]
pub async fn cover_lookup(address: String) -> Result<String, String> {
    tauri::async_runtime::spawn_blocking(move || retrieve(&address))
        .await
        .map_err(|_| "Interrupted")?
}

#[cfg(test)]
mod tests {
    use super::*;
    #[test]
    fn only_catalog_and_cover_hosts() {
        let valid = |s: &str, r| permitted(&Url::parse(s).unwrap(), r);
        assert!(valid(
            "https://covers.openlibrary.org/b/id/12-L.jpg?default=false",
            false
        ));
        assert!(valid(
            "https://openlibrary.org/search.json?title=A&limit=6",
            false
        ));
        assert!(!valid("https://openlibrary.org/other", false));
        assert!(!valid("https://archive.org/download/x", false));
        assert!(valid(
            "https://ia801.us.archive.org/view_archive.php?file=1",
            true
        ));
        assert!(!valid("http://127.0.0.1/", true));
        assert!(!valid("https://archive.org.example.com/download/x", true));
    }
    #[test]
    #[ignore = "contacts Open Library using public test data"]
    fn live_cover() {
        assert!(retrieve(
            "https://covers.openlibrary.org/b/isbn/9780140328721-L.jpg?default=false"
        )
        .unwrap()
        .starts_with("data:image/jpeg;base64,/9j/"));
        assert!(retrieve("https://openlibrary.org/search.json?title=Matilda&author=Roald+Dahl&fields=title%2Cauthor_name%2Ccover_i&limit=6").unwrap().contains("cover_i"));
    }
}
