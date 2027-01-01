---
title: Search Optimization
category: Frontend
tag: [SEO, GEO, Frontend]
---

> SEO는 검색 엔진이 웹페이지를 발견하고 이해하도록 돕는 작업이며, GEO는 생성형 AI 검색과 답변에서 콘텐츠가 활용되는 상황에 초점을 맞춥니다. `Schema.org`는 페이지의 정보를 구조화해 전달하는 어휘이고, `llms.txt`는 AI가 참고할 사이트 정보를 안내하기 위해 제안된 파일입니다.

---

## SEO

**SEO(Search Engine Optimization)**는 검색 엔진이 콘텐츠를 이해하고 사용자가 검색 결과에서 필요한 페이지를 찾을 수 있도록 웹사이트를 개선하는 작업입니다. 검색 엔진마다 동작은 다르지만, Google 검색은 일반적으로 다음 단계를 거칩니다.

- **Crawling**: 크롤러가 발견한 URL에 접근하여 페이지를 수집
- **Indexing**: 수집한 페이지의 내용을 분석하고 검색 색인에 저장
- **Serving**: 사용자의 검색어에 관련된 결과를 선택하여 표시

페이지가 공개되어 있어도 크롤링과 색인, 검색 결과 노출이 보장되는 것은 아닙니다. 사이트 내부 링크와 명확한 문서 구조를 통해 페이지를 찾기 쉽게 하고, 독자에게 유용한 내용을 제공하는 것이 기본입니다.

### Metadata

`title`, `description`, `canonical`은 페이지의 제목과 설명, 대표 URL을 전달할 때 사용하는 요소입니다.

```html
<head>
  <title>Search Optimization | Example Blog</title>
  <meta name="description" content="SEO와 GEO, 구조화 데이터를 정리합니다.">
  <link rel="canonical" href="https://example.com/search-optimization/">
</head>
```

- `title`: 페이지의 내용을 식별하는 제목
- `description`: 검색 결과의 설명에 활용될 수 있는 페이지 요약
- `canonical`: 중복되거나 유사한 페이지 중 대표로 사용하기를 원하는 URL

예시 주소는 실제 페이지의 공개 URL로 변경해야 합니다. Google은 `description` 대신 본문의 내용을 스니펫으로 사용할 수 있으며, `canonical`도 대표 URL 선택을 강제하지 않는 신호입니다.

### Crawl and Index

`robots.txt`, `sitemap.xml`, `noindex`는 검색 엔진과 관련이 있지만 목적이 서로 다릅니다.

| 구분 | 역할 | 주의점 |
| --- | --- | --- |
| `robots.txt` | 크롤러의 사이트 접근 규칙 전달 | URL이 검색 결과에 표시되지 않도록 보장하지 않음 |
| `sitemap.xml` | 검색 엔진에 발견할 URL 정보 제공 | 제출해도 크롤링이나 색인이 보장되지 않음 |
| `noindex` | 이를 지원하는 검색 엔진에 색인 제외 요청 | 크롤러가 페이지에 접근해 지시를 읽을 수 있어야 함 |

검색에서 제외할 페이지에 `noindex`를 적용했다면, 크롤러가 지시를 읽을 수 있도록 해당 페이지를 `robots.txt`로 차단하지 않아야 합니다. 민감한 정보는 검색 설정에 의존하지 않고 인증 등의 접근 제어로 보호해야 합니다.

---

## GEO

**GEO(Generative Engine Optimization)**는 생성형 AI 검색과 답변 환경에서 콘텐츠의 가시성을 높이는 작업을 가리킵니다. 기존 검색 결과의 링크뿐 아니라 AI가 답변을 구성할 때 참고하거나 출처로 제시할 수 있는 정보에도 관심을 둡니다.

| 구분 | SEO | GEO |
| --- | --- | --- |
| 주요 환경 | 검색 엔진의 검색 결과 | 생성형 AI 검색과 답변 |
| 관심 지점 | 페이지의 발견, 이해와 검색 노출 | 답변에 활용될 수 있는 콘텐츠와 출처 |
| 공통 기반 | 접근성, 명확한 구조, 유용하고 정확한 정보 | 접근성, 명확한 구조, 유용하고 정확한 정보 |

Google은 AI Overviews와 AI Mode도 기존 검색 시스템을 기반으로 하므로, 생성형 AI 검색을 위한 개선 역시 SEO의 일부로 설명합니다. 다른 서비스의 검색 및 출처 선택 방식은 다를 수 있으며, 특정 작업만으로 AI 답변의 인용을 보장할 수는 없습니다.

### Content Quality

검색 엔진이나 AI만을 위한 글보다 독자에게 필요한 정보를 정확하고 이해하기 쉽게 제공하는 것이 중요합니다.

- 핵심 개념과 답변을 앞부분에 간결하게 정리
- 명확한 제목과 문단으로 내용을 구분하고 중요한 정보는 텍스트로 제공
- 직접 확인한 예제, 실행 조건, 제약과 참고한 출처를 함께 설명
- 변경되는 정보와 문서 링크를 점검하고 오래된 내용을 수정

Google의 생성형 AI 검색 기능에서 지원 링크로 표시되려면 색인, 스니펫 표시 자격 및 Search Console의 관련 설정 등 요구사항을 충족해야 합니다. 요구사항을 충족해도 실제 노출이 보장되는 것은 아닙니다.

---

## Schema.org

`Schema.org`는 웹에서 사람, 글, 제품 등 대상과 속성을 공통된 의미로 표현하기 위한 어휘입니다. 검색 엔진은 페이지에 포함된 구조화 데이터를 통해 콘텐츠의 유형이나 작성자, 게시일 등의 정보를 더 명확하게 이해할 수 있습니다.

구조화 데이터는 `Schema.org`의 어휘를 `JSON-LD`, `Microdata`, `RDFa` 등의 형식으로 표현할 수 있습니다. Google은 일반적으로 페이지 본문과 데이터를 분리해 관리하기 쉬운 `JSON-LD`를 권장합니다.

### BlogPosting

다음은 블로그 글에 `BlogPosting` 유형을 적용하는 예시입니다. HTML의 `<head>` 또는 `<body>`에 추가할 수 있으며, 속성은 실제 사용자에게 보이는 페이지의 내용과 일치해야 합니다.

```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "BlogPosting",
  "headline": "Search Optimization",
  "datePublished": "2027-01-03T09:00:00+09:00",
  "author": {
    "@type": "Person",
    "name": "Example Author"
  }
}
</script>
```

- `@context`: 사용할 어휘인 `Schema.org` 지정
- `@type`: 설명하는 대상의 유형
- `headline`: 글의 제목
- `datePublished`: 글의 최초 게시 일시
- `author`: 글을 작성한 사람이나 조직

게시 시각과 작성자는 예시이며, 실제 값으로 변경해야 합니다. 수정 시각인 `dateModified`나 글을 대표하는 `image`도 해당 정보가 있는 경우 추가할 수 있습니다.

### Validation

구조화 데이터의 문법이 올바르더라도 검색 결과의 특별한 표시나 AI 답변 인용이 보장되지는 않습니다. Google이 지원하는 기능과 속성은 유형마다 다르므로 해당 문서를 확인해야 합니다.

- Google의 Rich Results Test로 지원되는 구조화 데이터와 표시 가능 여부 점검
- Schema Markup Validator로 `Schema.org` 어휘와 구조 확인
- 구조화 데이터가 실제 페이지의 내용과 일치하는지 확인
- 배포 후 Search Console의 URL 검사 도구로 페이지 접근과 색인 상태 점검

Google은 생성형 AI 검색을 위해 별도의 `Schema.org` 유형이나 구조화 데이터가 필수는 아니라고 설명합니다. 구조화 데이터는 페이지의 의미를 전달하는 방법이지 검색 순위나 인용을 보장하는 설정이 아닙니다.

---

## llms.txt

`llms.txt`는 언어 모델이나 AI 에이전트가 사이트의 주요 내용을 파악하고 관련 문서를 찾도록 돕기 위해 제안된 Markdown 형식의 파일입니다. 보통 사이트 루트의 `/llms.txt`에 두며, 제안 문서는 특정 경로 아래의 내용을 안내하는 파일도 허용합니다.

### Structure

다음은 가상의 문서 사이트를 위한 예시입니다. 링크는 실제로 접근할 수 있는 문서 주소로 교체해야 합니다.

```markdown
# Example Docs

> Example 서비스의 주요 개념과 사용 방법을 안내합니다.

## Documentation

- [Getting Started](https://example.com/docs/getting-started.md): 시작 방법
- [API Reference](https://example.com/docs/api.md): API 사용 방법
```

제안된 형식은 사이트나 프로젝트 이름을 `#` 제목으로 두고, 선택적으로 요약과 문서 링크를 추가합니다. 제공하는 내용은 짧고 명확하게 유지하고, 원본 문서와 링크가 바뀌면 함께 갱신하는 것이 좋습니다.

### Limitations

`llms.txt`는 사이트 내용을 안내하는 선택적인 제안입니다. `robots.txt`처럼 크롤러 접근 정책을 전달하거나 `noindex`처럼 색인을 제어하지 않으며, 파일을 제공해도 AI 서비스가 반드시 읽거나 따르는 것은 아닙니다.

2027년 1월 기준 Google은 생성형 AI 기능을 포함한 Google Search에서 `llms.txt`를 특별한 신호로 사용하지 않는다고 설명합니다. 다른 서비스의 지원 여부는 각 서비스의 공식 문서를 확인해야 합니다.

---

## References

- [Google Search Central 공식 문서](https://developers.google.com/search/docs)
- [Schema.org 공식 문서](https://schema.org/)
- [llms.txt 제안 문서](https://llmstxt.org/)

<nav class="post-toc" markdown="1">
  <h2>Contents</h2>
* TOC
{:toc}
</nav>
