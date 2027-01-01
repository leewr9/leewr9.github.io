# Post Writing Guidelines

Apply these guidelines when creating or editing posts in `_posts`. Do not modify existing posts in bulk unless requested.

## Topic and Title

- Focus each post on one topic, organizing its related concepts and practical uses.
- Write the title and main headings (`##`) as nouns or noun phrases, not sentences. Examples: `Authentication Methods`, `Data Management`, `인증 방식`.
- Prefer concise English noun phrases for titles and main headings, as in existing posts, but use Korean when it better suits the topic.
- Use recognizable concept names, class names, function names, commands, or similar terms for subheadings. Preserve the exact spelling and capitalization of code identifiers.

## Files and Metadata

- Save posts in the relevant `_posts/<topic>/` directory using the format `YYYY-MM-DD-Title.md`.
- Use the same title in the filename and `title`. Do not rename or change the dates of existing posts unless requested.
- Include `title`, `category`, and `tag` in YAML front matter. Follow existing category names and provide relevant `tag` keywords as an array.
- Do not unnecessarily duplicate defaults such as `layout` and `author` supplied by the site configuration.

## Structure

1. After the front matter, use a blockquote (`>`) to briefly summarize the topic's definition, purpose, scope, or key points. Present what readers need to know first rather than a long background.
2. After a horizontal rule (`---`), organize the main content under `##` headings, with related details under `###` and, only when needed, `####`.
3. Separate main sections with horizontal rules. Briefly explain each concept or its role first, then expand with characteristics, use cases, examples, and cautions as needed.
4. Research technical topics using only Wikipedia and official documentation for the relevant technologies, projects, or organizations. End technical posts with `## References` linking only to Wikipedia or official documentation actually consulted. Keep references concise: normally list one main documentation or Wikipedia link per source instead of individual pages. For images or similar material, link to the specific source when attribution is needed. Do not invent or cite unverified sources.
5. Place the existing Jekyll table-of-contents block at the end. References may be omitted from reflections and other posts that do not use external sources.

## Style and Language

- Write explanations primarily in Korean, using conventional English forms for technical terms and proper names.
- For technical posts, use a concise explanatory style with Korean `~입니다` and `~합니다` endings. Reflections may naturally express personal experiences and thoughts.
- When needed, explain an acronym or unfamiliar term on first use, including its original or full form.
- Make explanations easy to revisit and apply. Rather than merely listing features, include context, selection criteria, trade-offs, and limitations when relevant.
- Do not state uncertain facts or experiences not personally encountered as fact. Verify existing posts' claims and examples rather than repeating errors or outdated information.

## Examples and Formatting

- Use inline code or fenced code blocks with a language identifier for code, commands, configuration, paths, and identifiers.
- Keep examples limited to what is needed to explain the topic. Include prerequisites and expected results when important, and make variable and file dependencies between examples clear.
- Use placeholders instead of real passwords, tokens, or other secrets.
- Use lists for features and options, and tables when a comparison is useful. Include images only when they aid understanding, and verify that their paths point to existing files.
- When Jekyll would interpret Liquid syntax inside a code block, wrap the block in `{% raw %}` and `{% endraw %}`.

## Basic Template

This is the basic structure for a technical post. Adapt the headings and examples to the topic, and replace the English placeholders with Korean explanations.

````markdown
---
title: Example Topic
category: Example
tag: [Topic, Example]
---

> Briefly summarize the topic's definition, purpose, and key points.

---

## Core Concept

Explain the core concept and its context.

### Example

Explain what the example does.

```python
print("example")
```

---

## References

- [Official documentation](https://example.com/)

<nav class="post-toc" markdown="1">
  <h2>Contents</h2>
* TOC
{:toc}
</nav>
````
