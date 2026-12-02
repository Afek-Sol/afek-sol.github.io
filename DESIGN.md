# Design direction

An editorial engineering portfolio: white background, charcoal text, cool gray bands, and one restrained blue accent. The opening viewport answers who Afek is, what he builds, and where a recruiter can find projects and the resume. Real evidence supports the technical explanations on separate pages.

## Research, December 2, 2026

| Portfolio                                      | Observations                                                                                                                      | Applied decision                                                                                                                                                           |
| ---------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [Brittany Chiang](https://brittanychiang.com/) | Clear professional introduction, dated experience, specific project and technology descriptions, visible social and resume links. | Lead with role and useful work, retain dates and contributions, make the CV immediately accessible. Use independent pages rather than reproducing its long-page structure. |
| [Keita Yamada](https://p5aholic.me/)           | Restrained navigation, light/dark controls, project emphasis, consistent typography.                                              | Use whitespace and one type family; keep theme controls small. Avoid experimental motion that slows recruiter scanning.                                                    |
| [Lee Robinson](https://leerob.com/)            | Concise identity and biography, strong text hierarchy, direct links and easy reading.                                             | Prefer plain professional language, compact navigation, and readable line lengths.                                                                                         |
| [Josh W. Comeau](https://www.joshwcomeau.com/) | Clear topic hierarchy and descriptive links; a recognizable typographic personality across deep content.                          | Case studies have meaningful headings, readable explanations, and accessible interactive controls. Avoid importing a blog’s content density into the homepage.             |
| [Tamal Sen](https://www.tamal.dev/)            | Expertise, project descriptions, professional history, contact, and project imagery form a complete narrative.                    | Connect capabilities to real projects and experience; keep contact a clear final action.                                                                                   |

The five live pages were retrieved before implementation. These are design observations, not claims of comprehensive accessibility or responsive testing of the reference sites. Tamal’s page required direct HTML retrieval after the web reader failed. Resume accessibility and contact are emphasized in this implementation even where a reference does not expose them prominently.

## Tokens and components

- White `#ffffff`; text `#17212b`; muted text `#526170`; accent `#244e83`; surface `#f0f3f6`; border `#d6dee6`.
- Dark theme uses `#141b23`, `#ecf0f5`, and a light blue accent with verified contrast through axe.
- System sans-serif stack; 16px body, 14–15px secondary labels, 56px desktop name and 36px mobile name. Content headings stay moderate.
- 1184px desktop reading area; desktop gutters 48px, mobile gutters 20px. Open rows and rules instead of repeated card grids.
- Shared header, real route navigation, active links, keyboard skip link, buttons, project rows, case-study layout, accessible flow diagrams, footer, and print rules.
- Product screenshots keep their natural colors without overlays. Video does not autoplay or preload content.

## Preview and implementation comparison

A generated desktop/mobile concept board was completed before implementation. It also established experience and case-study layout families. It is a private design reference, not a project screenshot.

| Comparison point            | Final implementation                                                                                         |
| --------------------------- | ------------------------------------------------------------------------------------------------------------ |
| White/charcoal/blue palette | Retained with CSS variables and a separately checked dark theme.                                             |
| Desktop opening composition | Name, title, introduction and two actions on the left; three capability descriptions on the right.           |
| Mobile continuation         | One column, full-width primary actions, collapsible navigation, vertically stacked proof band.               |
| Selected work               | Real Auto4You media plus case-study action, followed by compact secondary project rows.                      |
| Downstream rhythm           | Cool gray proof/contact bands, fine rules, open content, and a simple footer.                                |
| Case-study layout           | Same type system with evidence media, technical body, and a secondary project rail; single column on mobile. |

The generated concept contained placeholder copy, an incorrect date, and an incorrect Auto4You stack. Verified CV/repository content overrides these concept details. Arrow icons were omitted according to Sites guidance. Actual project images replace the concept’s media placeholders. The deployed site uses verified content rather than treating generated text as evidence.

Desktop and mobile screenshots were compared against the concept using image inspection. No claim of pixel identity is made: the concept is a design reference whose content was corrected to satisfy the brief.

## Recruiter review

The homepage provides a role, clear actions, professional experience, education, and one flagship project without requiring exploration. Project pages explain the purpose before architecture. The CV works as HTML, embedded PDF, download, and print. Contact uses verified destinations and functional clipboard copying. No unverified job-seeking status, achievement percentages, fake contact form, or private repository links appear.
