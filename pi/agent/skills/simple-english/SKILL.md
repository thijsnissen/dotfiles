---
name: simple-english
description: Write, rewrite, or review factual text for non-specialists when asked for plain
  English, documentation, translation-ready text, or Simplified Technical English (ASD-STE100).
disable-model-invocation: true
---

# Simple English

## Process

1. Use Plain mode unless the user requests STE or ASD-STE100. Exclude persuasive and brand writing unless requested.
2. Apply procedural rules to instructions and descriptive rules to explanations, including within the same document.
3. Rewrite with the Rules. For reviews, quote each violation and give a correction.
4. Audit meaning, terminology, sentence length, and grammar. Check that each step identifies its target and follows its prerequisites.
5. In Strict mode, check the official standard and dictionary if available. Otherwise, state once that compliance is unverified.

## Rules

- Preserve facts, uncertainty, code, identifiers, commands, flags, paths, quoted errors, and product names. Do not invent causes, measurements, actors, or prerequisites.
- In procedures, use the imperative, one instruction per sentence, and at most 20 words per sentence. Put conditions before commands. Keep requirements and limits in steps, not notes.
- In descriptions, use at most 25 words per sentence and six sentences per paragraph. Give one new fact per sentence and one topic per paragraph.
- Prefer active voice and simple tenses. Keep passive voice when the actor is unknown. Do not change timing or meaning to simplify grammar.
- Use `must` for requirements. Preserve distinctions between requirements, recommendations, permission, possibility, and ability when changing modal verbs.
- Keep necessary articles and `that`. Avoid contractions, semicolons, and dashes between statements. Preserve ranges and hyphenated terms.
- Use consistent technical terms and American spelling. Do not merge distinct concepts to simplify vocabulary.
- Break noun chains longer than three words with prepositions. Preserve fixed technical names; introduce a short form if needed.
- Define unfamiliar concepts briefly at first use. Put dependencies before the steps that need them.
- Prefer short, direct words when meaning is unchanged. Remove filler, unsupported praise, vague attribution, and repetitive summaries. Replace vague claims with known behavior or measurements.
- Use numbered lists for ordered steps, with one instruction per item. Keep list items parallel and formatting structural, not decorative.
- Put warnings and required confirmations before the affected action. State the hazard, consequence, and avoidance action. Use WARNING for injury risk and CAUTION for damage or data loss.
- For error messages, give the failure, known cause, and known recovery action. For incident reports, distinguish facts from unknowns. For release notes, give one change per entry and put required migration actions first.
- Preserve UI length limits. Exempt labels and buttons from full-sentence grammar.
- In Strict mode, use dictionary-approved words, meanings, parts of speech, and forms, or permitted technical nouns and verbs. Prefer approved single-word verbs. Do not infer approval from familiarity or this skill.
- Claim ASD-STE100 compliance or cite rule numbers only after checking the relevant text against the official standard and dictionary. Distinguish this skill's style choices from standard requirements.
