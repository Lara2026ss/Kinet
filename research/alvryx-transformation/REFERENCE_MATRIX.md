# ALVRYX transformation — reference matrix

Research status: 2026-11-05. The Orbit Chrome connection timed out, so direct page inspection was attempted through the available web reader. No visual content is inferred for inaccessible posts.

| Reference | Finding | Technique | Application to ALVRYX | Priority |
|---|---|---|---|---|
| [Viktor Oddy · 2117959947204092218](https://x.com/viktoroddy/status/2117959947204092218) | Inaccessible to the reader (HTTP 403). | Not confirmed. | No design decision taken from this post. | Deferred |
| [A_omaf · 2118081473551212919](https://x.com/A_omaf/status/2118081473551212919) | Inaccessible to the reader (HTTP 403). | Not confirmed. | No design decision taken from this post. | Deferred |
| [desdivj · 2118290722889908705](https://x.com/desdivj/status/2118290722889908705) | Inaccessible to the reader (HTTP 403). | Not confirmed. | No design decision taken from this post. | Deferred |
| [kvnkld · 2118347789847671127](https://x.com/kvnkld/status/2118347789847671127) | Inaccessible to the reader (HTTP 403). | Not confirmed. | No design decision taken from this post. | Deferred |
| [neropursue · 2118227939355426959](https://x.com/neropursue/status/2118227939355426959) | Inaccessible to the reader (HTTP 403). | Not confirmed. | No design decision taken from this post. | Deferred |
| [benchodev · 2118443233097425297](https://x.com/benchodev/status/2118443233097425297) | Inaccessible to the reader (HTTP 403). | Not confirmed. | No design decision taken from this post. | Deferred |
| [emilkowalski · 2118332860457197788](https://x.com/emilkowalski/status/2118332860457197788) | Inaccessible to the reader (HTTP 403). | Not confirmed. | No design decision taken from this post. | Deferred |
| [Kubai087 · 2118292026756321720](https://x.com/Kubai087/status/2118292026756321720) | Inaccessible to the reader (HTTP 403). | Not confirmed. | No design decision taken from this post. | Deferred |
| [x6sense · 2118180529640264150](https://x.com/x6sense/status/2118180529640264150) | Inaccessible to the reader (HTTP 403). | Not confirmed. | No design decision taken from this post. | Deferred |
| [Arc UI introduction](https://uiarc.dev/docs/introduction) | React items are copied into the app as owned TSX/CSS source; docs include keyboard, accessibility, and motion notes. | Reusable components with local source and a shared motion foundation. | Keep the existing Motion 12 stack and implement ALVRYX-native components instead of adding Arc dependencies. | Applied |
| [Arc UI motion](https://uiarc.dev/docs/motion) | Recommends transform/opacity for motion, interruptible transitions, and reduced-motion branches. | Springs and easing tokens; reduced-motion behavior. | The logo entrance uses transform/opacity and is disabled under `prefers-reduced-motion`. | Applied |
| [Arc UI installation](https://uiarc.dev/docs/installation) | Existing React 19 + TypeScript + `@/*` projects are supported; items can be copied or installed through its registry. | Copy-source installation with CSS modules. | No new UI dependency was needed for this transformation. | Applied |
| [Apple materials](https://developer.apple.com/design/human-interface-guidelines/materials) | Reader returned a JavaScript-required shell; its Markdown alternative was not readable through this connector. | Not confirmed in this pass. | Existing glass surfaces were retained and limited to navigation/control surfaces; no new Apple-specific behavior is claimed. | Deferred |
| [Apple Liquid Glass overview](https://developer.apple.com/documentation/TechnologyOverviews/liquid-glass) | Reader returned a JavaScript-required shell; its Markdown alternative was not readable through this connector. | Not confirmed in this pass. | No claims about exact Liquid Glass implementation are made from this page. | Deferred |

## Design decisions

- The ALVRYX mark uses the supplied original raster asset; the page wordmark remains vector-rendered for legibility at small sizes.
- A short opacity/transform entrance and restrained blue hover glow are applied to the original mark. Global reduced-motion CSS removes the travel animation.
- The ALVRYX blue palette replaces remaining copper accents in the public interface.
- Browser-based visual comparison and the nine X references remain deferred because Orbit could not connect to Chrome and the web reader returned 403 for each post.
