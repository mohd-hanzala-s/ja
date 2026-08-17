# Skills Taxonomy Selection

**Key criteria (score candidate taxonomies against these):**
1. **Purpose fit** — Do you need occupation descriptors (O*NET/ISCO), a linked occupation–skill model (ESCO), a responsibility-level spine (SFIA), or a live market skill list (Lightcast)? Pick by the decision it must support.
2. **Granularity vs. maintainability** — Thousands of fine-grained skills give precision but demand curation. A few hundred competencies are easier to govern but fuzzier.
3. **Level semantics** — Does the taxonomy express proficiency/responsibility (SFIA's seven levels, O*NET's importance/level ratings) or just presence/absence? Career architecture needs level semantics.
4. **Machine-readability & IDs** — Stable IDs and parent/child relations (Lightcast, ESCO) enable role mapping and skills-adjacency analytics later (the academy's "Internal Mobility" path).
5. **License & cost** — SFIA is free for non-commercial use; ESCO/O*NET/ISCO/WEF are open; Lightcast is open-to-browse but commercial for API use; Korn Ferry/Mercer/LinkedIn are proprietary.
6. **Currency** — Market-derived taxonomies (Lightcast) track new skills faster; statistical classifications (ISCO-08) update slowly by design.
7. **Coverage of the target org** — A RegTech/SaaS taxonomy must cover engineering, data, product, sales, and corporate functions; no single standard covers all equally well.

**Key questions to answer before committing:**
- What will this taxonomy drive first — job profiles, role-to-skill mapping, learning recommendations, or workforce planning?
- Do we need it to interoperate with external labor-market or government data (favor ESCO/ISCO/O*NET/Lightcast)?
- Who maintains it and how often (governance), and do we have a level-of-responsibility backbone (SFIA) to hang it on?
- Will we adopt an existing standard as a subset, or map our internal terms to it (the WEF "adopt, don't invent" recommendation)?

**Common pitfalls:**
- Confusing an occupation classification (ISCO-08) with a skills taxonomy — they are complementary, not interchangeable.
- Adopting a taxonomy with no proficiency/level semantics and expecting it to drive career progression.
- Building a bespoke vocabulary instead of mapping to a standard, destroying comparability with market data.
- Copying a proprietary firm's ladder structure verbatim (licensing + "not your org's strategy" risk).
- Letting a skills list sprawl without category/sub-category structure or unique IDs, which makes role mapping and analytics impossible later.
- Treating levels as promotion checklists rather than cumulative behavioral expectations (both Dropbox and SFIA warn against this explicitly).
