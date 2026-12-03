/* Source references and original application tasks for the formal course. */
(function (root) {
  'use strict';

  const content = root.AlfredCetaSourceContent;
  const guide = 'Associate_CET_Study_Guide_Sixth_Edition.pdf';
  const guideOffset = 9;
  const astUrl = 'https://www.etai.org/practice_exams/ceta.htm';
  const errataUrl = 'https://www.etai.org/6thEdASTErrataSheet.pdf';
  const em5Url = 'https://www.etai.org/comps/EM5_comps.pdf';

  function printRange([first, last]) {
    return first === last ? String(first) : first + '–' + last;
  }

  function guideUrl(printedPage) {
    return guide + '#page=' + (printedPage + guideOffset);
  }

  function guideChapterUrl(chapter) {
    return 'resources.html?source=guide&chapter=' + chapter + '#guide-chapter-' + chapter;
  }

  function guidedReadingLinks(readingId) {
    const assignment = content.assignments[readingId];
    if (!assignment) return '';
    const links = assignment.printed.map(([start]) =>
      `<a href="${guideUrl(start)}" target="_blank" rel="noopener noreferrer">Open printed p. ${start} ↗</a>`
    );
    return `<p>${links.join(' · ')} · <a href="${guideChapterUrl(assignment.chapter)}">Chapter and quiz practice</a></p>`;
  }

  function applySourceContent() {
    const course = root.ALFRED_CETA_DATA?.course || [];
    for (const module of course) {
      for (const page of module.pages) {
        const key = module.id + ':' + page.id;
        const paragraphs = page.goldTeaching.paragraphs;
        const notes = content.lessonNotes[key];
        if (notes) paragraphs.push(...notes);

        const heading = content.lessonHeadings?.[key];
        if (heading) {
          const paragraph = paragraphs.find(([title]) => title === heading[0]);
          if (paragraph) paragraph[0] = heading[1];
        }
      }

      for (const reading of module.readings) {
        const assignment = content.assignments[reading.id];
        if (!assignment) continue;
        reading.pages = assignment.pages;
        reading.firstRequiredPage = assignment.printed[0][0];
        reading.afterPageIndex = module.pages.findIndex(p => p.id === assignment.page);
        if (assignment.instruction) reading.instruction = assignment.instruction;
      }

      const contract = module.curriculumSourceContract;
      if (contract) {
        const assigned = content.ast.filter(item => item.module === module.id).map(item => item.number);
        contract.astPracticeNumbers = [...new Set([...contract.astPracticeNumbers, ...assigned])].sort((a, b) => a - b);
      }
    }

    for (const readings of Object.values(root.AlfredModuleReadings || {})) {
      for (const reading of readings) {
        const assignment = content.assignments[reading.id];
        if (!assignment) continue;
        reading.pages = assignment.pages;
        reading.firstRequiredPage = assignment.printed[0][0];
        if (assignment.instruction) reading.instruction = assignment.instruction;
        // Preserve the ordered checkpoint IDs and earlier optional-skip outcomes.
        if (assignment.supporting) reading.placementInferred = false;
      }
    }
  }

  function create(data, esc, moduleUrl) {
    const modules = new Map(data.course.map(module => [module.id, module]));
    const objectives = new Map(data.course.flatMap(module => module.objectives.map(o => [o.id, { module, objective:o }])));
    const astByLesson = new Map();

    for (const item of content.ast) {
      const key = item.module + ':' + item.page;
      if (!astByLesson.has(key)) astByLesson.set(key, []);
      astByLesson.get(key).push(item);
    }

    function practiceUrl(id) {
      const { module } = objectives.get(id);
      return moduleUrl(module.id, 'apply') + '&objective=' + encodeURIComponent(id) + '#competency-task';
    }

    function lessonUrl(module, pageId) {
      const index = module.pages.findIndex(p => p.id === pageId);
      return moduleUrl(module.id, 'learn', index >= 0 ? index : 0);
    }

    function detailId(moduleId, pageId, index) {
      return `detail-${moduleId}-${pageId}-${index + 1}`;
    }

    function lessonDetailUrl(module, pageId, index) {
      return lessonUrl(module, pageId) + '#' + detailId(module.id, pageId, index);
    }

    function lessonDetails(module, page, formatText) {
      const details = content.lessonDetails?.[module.id + ':' + page.id] || [];
      const links = details.map((detail, index) =>
        `<a href="#${detailId(module.id, page.id, index)}">${esc(detail.title)}</a>`
      );
      const sections = details.map((detail, index) => {
        const id = detailId(module.id, page.id, index);
        const figure = detail.figure;
        const illustration = figure ? `<figure class="gold-visual">
          <img src="${esc(figure.file)}" alt="${esc(figure.alt)}" loading="lazy">
          <figcaption>${esc(figure.caption)}
            ${figure.credit ? `<span class="gold-credit">${esc(figure.credit)} · <a href="${esc(figure.source)}" target="_blank" rel="noopener noreferrer">Original image</a> · <a href="${esc(figure.license)}" target="_blank" rel="noopener noreferrer">CC BY-SA 4.0</a></span>` : '<span class="gold-credit">Alfred teaching diagram</span>'}
          </figcaption>
        </figure>` : '';
        const references = detail.printed.map(n => bookLink([n, n], 'Study guide p. ' + n));
        for (const [label, url] of detail.references || []) {
          references.push(`<a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(label)} ↗</a>`);
        }
        return `<section class="gold-section" id="${id}" aria-labelledby="${id}-title">
          <h3 id="${id}-title">${esc(detail.title)}</h3>
          ${detail.reading.map(text => `<p>${formatText(text)}</p>`).join('')}
          ${illustration}
          <h4>Worked example</h4><p>${formatText(detail.example)}</p>
          <div class="muted-box">
            <h4>Try it</h4><p>${formatText(detail.prompt)}</p>
            <details><summary>Reveal the reasoning</summary><p>${formatText(detail.answer)}</p></details>
          </div>
          <p class="small">${references.join(' · ')}</p>
        </section>`;
      }).join('');
      return {
        navigation: links.length ? `<nav class="small" aria-label="Go to a topic in this lesson">${links.join(' · ')}</nav>` : '',
        sections
      };
    }

    function searchLessonDetails(module, page, term) {
      const details = content.lessonDetails?.[module.id + ':' + page.id] || [];
      return details.flatMap((detail, index) => {
        if (![detail.title, ...detail.reading].join(' ').toLowerCase().includes(term)) return [];
        const intro = detail.reading[0];
        return [{
          title: detail.title,
          url: lessonDetailUrl(module, page.id, index),
          kind: module.id + ' · Teaching page',
          detail: intro.length > 160 ? intro.slice(0, 157) + '…' : intro
        }];
      });
    }

    function objectiveLesson(id) {
      const { module, objective } = objectives.get(id);
      const page = module.pages.find(p => p.id === content.tasks[id]?.lesson) ||
        module.pages.find(p => p.sectionId === objective.sectionId);
      return lessonUrl(module, page?.id);
    }

    function objectiveLinks(ids) {
      return ids.map(id => {
        const { objective } = objectives.get(id);
        return `<a href="${practiceUrl(id)}" title="${esc(objective.title)}">Practice ${esc(id)}</a>`;
      }).join(' · ');
    }

    function bookLink(pages, label) {
      return `<a href="${guideUrl(pages[0])}" target="_blank" rel="noopener noreferrer">${esc(label || 'Printed pp. ' + printRange(pages))} ↗</a>`;
    }

    function clearReadingLinks(assignment) {
      return assignment.printed.map(range =>
        bookLink(range, (range[0] === range[1] ? 'Open printed p. ' : 'Open printed pp. ') + printRange(range))
      ).join(' · ');
    }

    function readingCards(readings, { inline = false } = {}) {
      return readings.map(reading => {
        const assignment = content.assignments[reading.id];
        if (!assignment) return '';
        return `<section class="${inline ? 'gold-guide' : 'guide-card'}">
          <div class="gold-case-kicker">${assignment.supporting ? 'Supporting reading' : 'Assigned reading'} · ETA Sixth Edition</div>
          <h3>Chapter ${assignment.chapter} · printed pp. ${esc(assignment.pages)}</h3>
          <p>${esc(reading.instruction)}</p>
          ${reading.bookBasedRetrievalTask ? `<p><strong>Check your understanding</strong> ${esc(reading.bookBasedRetrievalTask)}</p>` : ''}
          <p class="small">${clearReadingLinks(assignment)} · <a href="${guideChapterUrl(assignment.chapter)}">Chapter and quiz practice</a></p>
        </section>`;
      }).join('');
    }

    function sourcesAtLesson(page, module) {
      const group = astByLesson.get(module.id + ':' + page.id) || [];
      const section = module.sections.find(s => s.id === page.sectionId);
      if (!group.length && !section?.objectiveIds?.length) return '';
      return `<section class="gold-source" aria-label="Practice linked to this lesson">
        <h3>Practice this lesson</h3>
        ${section?.objectiveIds?.length ? `<p class="small">${objectiveLinks(section.objectiveIds)}</p>` : ''}
        ${group.length ? `<p class="small">ETA AST practice ${group.map(item =>
          `<a href="resources.html?source=ast#ast-${item.number}" title="${esc(item.topic)}">Q${item.number}</a>`
        ).join(' · ')}</p>` : ''}
      </section>`;
    }

    function valueCheck(id, fields) {
      if (!fields?.length) return '';
      return `<form id="competency-values" class="competency-values" data-objective="${esc(id)}">
        <fieldset>
          <legend>Check calculated values</legend>
          <div class="competency-value-fields">${fields.map((field, index) =>
            `<label>${esc(field.label)}${field.unit ? ' (' + esc(field.unit) + ')' : ''}
              <input class="field" name="value-${index}" type="number" step="any" required>
            </label>`
          ).join('')}</div>
        </fieldset>
        <button type="submit" class="btn outline">Check values</button>
        <p role="status" id="competency-value-result"></p>
      </form>`;
    }

    function practice(module, selectedId) {
      if (!module.objectives.length) return '';
      const objective = module.objectives.find(o => o.id === selectedId) || module.objectives[0];
      const task = content.tasks[objective.id];
      const choose = `<form action="learn.html#competency-task" method="get" class="inline-buttons">
        <input type="hidden" name="module" value="${esc(module.id)}">
        <input type="hidden" name="stage" value="apply">
        <label for="competency-task-choice">Competency</label>
        <select id="competency-task-choice" name="objective" class="field">${module.objectives.map(o =>
          `<option value="${esc(o.id)}"${o.id === objective.id ? ' selected' : ''}>${esc(o.id + ' · ' + o.title)}</option>`
        ).join('')}</select>
        <button class="btn outline" type="submit">Open task</button>
      </form>`;
      const evidence = task.kind === 'observed' ?
        'Use qualified observation to record physical performance. The written task is a rehearsal.' :
        'Compare your reasoning with the model. This exercise does not change your scored results.';
      const related = (task.relatedLessons || []).map(([label, moduleId, pageId]) =>
        `<a href="${lessonUrl(modules.get(moduleId), pageId)}">${esc(label)}</a>`
      );
      return `<section class="card" id="competency-task" aria-labelledby="competency-task-title">
        <h2 id="competency-task-title">Competency practice</h2>
        ${choose}
        <h3>${esc(objective.id)} · ${esc(objective.title)}</h3>
        <p>${esc(task.prompt)}</p>
        ${task.kind === 'reference' ? `<p><a href="${em5Url}" target="_blank" rel="noopener noreferrer">Open the ETA EM5 outline ↗</a></p>` : ''}
        <label for="competency-response" class="field-label">Your reasoning</label>
        <textarea id="competency-response" class="field" rows="5" maxlength="4000" placeholder="Write your answer or sketch the solution on paper."></textarea>
        ${valueCheck(objective.id, task.values)}
        <details class="muted-box">
          <summary>Check your reasoning</summary>
          <p>${esc(task.model)}</p>
          <p class="small">${evidence}</p>
        </details>
        <p class="small"><a href="${objectiveLesson(objective.id)}">Review the teaching</a>${related.map(link => ' · ' + link).join('')} · <a href="standards.html?module=${module.id}">Competency list</a></p>
      </section>`;
    }

    function libraryLinks() {
      return `<nav class="inline-buttons course-source-links" aria-label="Course source guides">
        <a class="btn outline" href="standards.html">2027 competency outline</a>
        <a class="btn outline" href="resources.html?source=ast">ETA AST practice</a>
        <a class="btn outline" href="resources.html?source=guide">Sixth Edition study guide</a>
      </nav>`;
    }

    function astReview() {
      return `<section class="card" aria-labelledby="ast-review-title">
        <h2 id="ast-review-title">ETA AST practice test</h2>
        <p>Use ETA’s original test, then find the teaching and a fresh activity for each question number.</p>
        <p><a class="btn" href="${astUrl}" target="_blank" rel="noopener noreferrer">Open ETA’s practice test ↗</a></p>
        <div class="table-scroll"><table class="simple-table"><thead><tr>
          <th scope="col">Item</th><th scope="col">Skill or concept</th><th scope="col">Review</th>
        </tr></thead><tbody>
        ${content.ast.map(item => {
          const module = modules.get(item.module);
          const page = module.pages.find(p => p.id === item.page);
          return `<tr id="ast-${item.number}">
            <th scope="row">Q${item.number}</th><td>${esc(item.topic)}${item.note ? `<p class="small">${esc(item.note)}</p>` : ''}</td>
            <td><a href="${lessonUrl(module, item.page)}">${esc(page.title)}</a><br>${objectiveLinks([item.objective])}</td>
          </tr>`;
        }).join('')}
        </tbody></table></div>
      </section>`;
    }

    function guideReview(chapter, form) {
      const chapters = Object.entries(content.chapters);
      const technicalWorkReview = lessonDetailUrl(modules.get('M28'), 'L28-0-02', 1);
      const groups = [1, 2].map(number => {
        const rows = content.appendix.filter(row => row.form === number);
        return `<details class="card guide-review-section" id="guide-practice-${number}"${String(number) === form ? ' open' : ''}>
          <summary>Appendix A · Practice Exam ${number}</summary>
          <p>${bookLink(rows[0].printed,'Open Practice Exam ' + number)} · ${bookLink([223,223],'Publisher answer section')}</p>
          ${number === 2 ? `<p class="small">Use the <a href="${errataUrl}#page=2" target="_blank" rel="noopener noreferrer">publisher corrections for Q2 and Q24 ↗</a>. Q6 and all four choices were checked against printed p. 202. <a href="${lessonDetailUrl(modules.get('M26'), 'L20-0-11', 1)}">Review analog receiver signal compression</a>.</p>` : ''}
          <div class="table-scroll"><table class="simple-table"><thead><tr><th scope="col">Questions</th><th scope="col">Review by topic</th></tr></thead><tbody>
          ${rows.map(row => `<tr><th scope="row">Q${esc(printRange(row.questions))}<br>${bookLink(row.printed)}</th>
            <td><ul>${row.topics.map(topic => `<li>${esc(topic.topic)}<br><span class="small">${objectiveLinks(topic.objectives)}</span></li>`).join('')}</ul></td></tr>`).join('')}
          </tbody></table></div>
        </details>`;
      }).join('');
      return `<section aria-labelledby="guide-review-title">
        <div class="card">
          <h2 id="guide-review-title">Sixth Edition study guide</h2>
          <p>Open the printed chapter, then use the practice links to check the skills in each section. These page references use the printed numbers in Alfred’s scan.</p>
          <p>${bookLink([1,1],'Open the book')} · <a href="${errataUrl}" target="_blank" rel="noopener noreferrer">Publisher errata ↗</a> · ${bookLink([223,223],'Quiz and exam answer section')}</p>
        </div>
        ${chapters.map(([n, ch]) => `<details class="card guide-review-section" id="guide-chapter-${n}"${n === chapter ? ' open' : ''}>
          <summary>Chapter ${n} · ${esc(ch.title)}</summary>
          <p>${bookLink(ch.printed,'Read chapter · printed pp. ' + printRange(ch.printed))} · ${bookLink(ch.quiz,(ch.quizLabel || 'Chapter quiz') + ' · printed pp. ' + printRange(ch.quiz))}</p>
          ${Number(n) === 1 ? '<p class="small">Program information reflects the printing. Check the current ETA listing for certification policies.</p>' : ''}
          ${n === '18' ? '<p><a href="#guide-appendix-c">Appendix C drawing walkthroughs</a></p>' : ''}
          ${n === '21' || n === '22' ? `<p><a href="${technicalWorkReview}">Work the Chapters 21–22 review</a></p>` : ''}
          <ul>${ch.sections.map(section => `<li>${bookLink(section.printed)} · ${esc(section.topic)}<br><span class="small">${objectiveLinks(section.objectives)}</span></li>`).join('')}</ul>
          <p class="small">${bookLink([223,223],'Open publisher answer section')}</p>
        </details>`).join('')}
        <details class="card guide-review-section">
          <summary>Unit review questions</summary>
          <ul>${content.unitReviews.map(([name,pages,chapterIds]) => `<li>${bookLink(pages,name)} · ${chapterIds.map(n => `<a href="${guideChapterUrl(n)}">Chapter ${n}</a>`).join(' · ')}</li>`).join('')}</ul>
          <p class="small">Unit 4 questions 6–7 were checked against printed p. 84. Review <a href="${lessonDetailUrl(modules.get('M12'), 'L08-0-02', 0)}">MOSFET gate impedance</a> and <a href="${lessonDetailUrl(modules.get('M12'), 'L10-0-02', 1)}">IC package space requirements</a>.</p>
          <p class="small">Unit 9 appears only in the ${bookLink([223,223],'answer key on p. 223')} in this printing. The Chapter 22 quiz on p. 193 is followed immediately by Appendix A on p. 194. <a href="${technicalWorkReview}">Work Alfred’s original Chapters 21–22 review</a> for practice with service records and technical writing.</p>
        </details>
        ${groups}
        <section class="card" id="guide-appendix-c" aria-labelledby="guide-appendix-c-title">
          <h3 id="guide-appendix-c-title">Appendix C · Circuit drawings</h3>
          <ul>
            <li>${bookLink([217,217],'Tuner and IF block · printed p. 217')} · <a href="${lessonDetailUrl(modules.get('M05'), 'L13-0-04', 0)}">Trace the tuner and IF block</a></li>
            <li>${bookLink([218,218],'Line rectifier · printed p. 218')} · <a href="${lessonDetailUrl(modules.get('M05'), 'L13-0-06', 0)}">Trace the line-rectifier section</a></li>
          </ul>
        </section>
      </section>`;
    }

    return { astReview, guideReview, lessonDetails, libraryLinks, objectiveLesson, practice, practiceUrl, readingCards, searchLessonDetails, sourcesAtLesson };
  }

  function bindValueCheck(form) {
    if (!form) return;
    const fields = content.tasks[form.dataset.objective].values;
    const result = form.querySelector('#competency-value-result');
    form.addEventListener('input', event => {
      event.target.removeAttribute('aria-invalid');
      result.textContent = '';
    });
    form.addEventListener('submit', event => {
      event.preventDefault();
      const missed = [];
      for (const [index, field] of fields.entries()) {
        const input = form.elements.namedItem('value-' + index);
        const correct = Number.isFinite(input.valueAsNumber) &&
          Math.abs(input.valueAsNumber - field.value) <= field.tolerance;
        if (correct) {
          input.removeAttribute('aria-invalid');
        } else {
          input.setAttribute('aria-invalid', 'true');
          missed.push(field.label);
        }
      }
      result.textContent = missed.length ?
        'Recheck your setup and units for ' + missed.join(', ') + '. Use the model reasoning if you get stuck.' :
        'All entered values match. Compare the model reasoning with your setup.';
    });
  }

  root.AlfredCetaSources = Object.freeze({ create, guidedReadingLinks, guideUrl, bindValueCheck });
  applySourceContent();
})(globalThis);
