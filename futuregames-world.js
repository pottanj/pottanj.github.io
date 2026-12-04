(() => {
  const copy = {
    meta: ['UX Research · Tjänstedesign · Unity', 'UX Research · Service Design · Unity'],
    question: ['Hur blir ett färdigt kursarbete en portfolio som studenter vågar visa och företag kan upptäcka?', 'How can completed coursework become a portfolio students feel ready to share and companies can discover?'],
    kicker: ['UX OCH TJÄNSTEDESIGN / GRUPPROJEKT', 'UX AND SERVICE DESIGN / GROUP PROJECT'],
    intro: ['Futuregames World är ett virtuellt campus där studenter kan visa sina projekt och företag kan upptäcka kompetensen bakom dem. Vårt fokus var steget från färdigt kursarbete till en presentation inför LIA.', 'Futuregames World is a virtual campus where students can showcase projects and companies can discover the people behind them. We focused on the step from completed coursework to a presentation for an education internship.'],
    watch: ['SE PROJEKTPRESENTATIONEN', 'WATCH THE PROJECT PRESENTATION'],
    film: ['Projektpresentation med campusvisning och bloopers', 'Project presentation with campus tour and bloopers'],
    filmLabel: ['Futuregames World, projektpresentation', 'Futuregames World, project presentation'],
    overview: ['Introduktion', 'Introduction'],
    research: ['Research', 'Research'],
    tour: ['Campusvisning', 'Campus tour'],
    clientLabel: ['UPPDRAG', 'BRIEF'],
    client: ['Futuregames, med fokus på Animation & VFX-studenters väg till LIA.', 'Futuregames, focusing on Animation & VFX students preparing for an education internship.'],
    roleLabel: ['MITT BIDRAG', 'MY CONTRIBUTION'],
    role: ['Idéutveckling, design och arbete i Unity med den gemensamma prototypen.', 'Concept development, design and Unity work on the shared prototype.'],
    outputLabel: ['LEVERANS', 'DELIVERABLE'],
    output: ['En spelbar Unity-prototyp och ett förslag på hur kursarbeten kan bli synliga portfolios.', 'A playable Unity prototype and a proposal for turning coursework into visible portfolios.'],
    problemLabel: ['PROBLEMET', 'THE PROBLEM'],
    problemTitle: ['Klart för kursen. Inte självklart redo att visas.', 'Finished for class. Not necessarily ready to share.'],
    problem: ['Vi undersökte varför projekt blev liggande efter inlämning. Gruppens enkät med tio studenter och två kvalitativa intervjuer pekade på högre egna kvalitetskrav, arbete med presentationen och behov av återkoppling.', 'We investigated why projects stayed unpublished after submission. The group’s survey of ten students and two qualitative interviews pointed to higher personal standards, presentation work and a need for feedback.'],
    higher: ['ställde högre krav på portfolion än på kursinlämningen.', 'set a higher standard for their portfolio than for coursework.'],
    material: ['hade tvekat, väntat eller valt bort projekt på grund av arbetet med presentationsmaterial.', 'had hesitated, delayed or left out projects because of the work involved in preparing presentation material.'],
    feedback: ['ville ha återkoppling från någon vars omdöme de litade på.', 'wanted feedback from someone whose judgement they trusted.'],
    sample: ['Resultaten beskriver de tio enkätsvaren och ska ses som ett utforskande underlag.', 'The results describe these ten survey responses and should be treated as exploratory evidence.'],
    designLabel: ['DESIGNRIKTNING', 'DESIGN DIRECTION'],
    designTitle: ['En tydligare väg från inlämning till upptäckt.', 'A clearer path from submission to discovery.'],
    design: ['I konceptet blir kursmaterial från Omniway ett utkast som studenten kan granska och anpassa under en bestämd period. Det individuella rummet visar projektet och den egna rollen. Arcade-huset och Exhibition Hall ger besökaren vägar att upptäcka arbetet och hitta personen bakom det.', 'In the concept, coursework from Omniway becomes a draft the student can review and adapt during a defined period. The individual room presents the project and the student’s role. The Arcade and Exhibition Hall give visitors ways to discover the work and find its creator.'],
    step1: ['Kursarbete', 'Coursework'],
    step2: ['Förhandsgranskning', 'Student review'],
    step3: ['Egen presentation', 'Personal presentation'],
    step4: ['Upptäckt och kontakt', 'Discovery and contact'],
    publishingAlt: ['Konceptbild av det föreslagna publiceringsflödet från Omniway till studentens förhandsgranskning', 'Concept illustration of the proposed publishing flow from Omniway to student review'],
    publishingCaption: ['Föreslaget flöde: studenten får granska utkastet innan det blir offentligt. Omniway-kopplingen är en del av konceptet.', 'Proposed flow: the student reviews the draft before it becomes public. The Omniway integration is part of the concept.'],
    contributionLabel: ['MITT ARBETE I GRUPPEN', 'MY WORK IN THE TEAM'],
    contributionTitle: ['Från idé till en miljö att prova.', 'From an idea to an environment we could try.'],
    arcadeTitle: ['Arcade-huset som mötesplats.', 'The Arcade as a meeting place.'],
    arcade: ['Jag bidrog med idén om Arcade-huset, där besökare kan provspela studentprojekt. Det gav företag en konkret anledning att utforska världen och upptäcka studenterna bakom spelen.', 'I contributed the idea for the Arcade, where visitors can try student game projects. It gave companies a concrete reason to explore the world and discover the students behind the games.'],
    unityTitle: ['Navigation och interaktion i Unity.', 'Navigation and interaction in Unity.'],
    unity: ['Jag arbetade mycket i Unity för att få våra gemensamma idéer att fungera i den spelbara miljön. Vi kunde prova hur besökaren hittar mellan platser, upptäcker projekt och går vidare till studenternas presentationer.', 'I worked extensively in Unity to make our shared ideas work in the playable environment. We could explore how visitors move between places, discover projects and continue to students’ presentations.'],
    valueTitle: ['Värde för flera användare.', 'Value for several audiences.'],
    value: ['Jag arbetade med hur studenternas rum, projekt och de gemensamma ytorna skulle hänga ihop. Målet var en upplevelse som passade Futuregames som spelskola och hjälpte både studenter och företag att hitta varandra.', 'I worked on how student rooms, projects and shared spaces could connect. The goal was an experience that fitted Futuregames as a games school and helped students and companies find each other.'],
    developmentAlt: ['Utvecklingen från Arcade-husets första idé och planritning till en sammanhängande campusdesign', 'Development from the first Arcade idea and floor plan to a connected campus design'],
    developmentCaption: ['Gemensam utveckling från den första Arcade-idén till ett campus med koppling till Futuregames logotyp. Mina bidrag omfattade idéutveckling, design och arbete i Unity.', 'Shared development from the first Arcade idea to a campus linked to the Futuregames logo. My contributions included concept development, design and Unity work.'],
    nextLabel: ['RESULTAT OCH NÄSTA STEG', 'OUTCOME AND NEXT STEPS'],
    nextTitle: ['Ett koncept att testa vidare med riktiga projekt.', 'A concept to test further with real projects.'],
    next: ['Vi tog fram en spelbar prototyp och ett sammanhängande tjänsteförslag. I utvärderingen föredrog en student att få granska och redigera materialet före publicering. Det gav stöd för att behålla förhandsgranskningen. Om upplägget leder till tidigare publicering och gör kompetenser lättare för företag att bedöma återstår att testa.', 'We produced a playable prototype and a connected service proposal. In the evaluation, a student preferred reviewing and editing material before publication, supporting the decision to retain student review. Whether the approach leads to earlier publication and makes skills easier for companies to assess still needs testing.'],
    team: ['Grupparbete med Anna Malmgren och Elmer Almer Ershagen.', 'A group project with Anna Malmgren and Elmer Almer Ershagen.']
  };
  window.futuregamesWorldTranslations = Object.fromEntries(Object.values(copy).map(([sv,en]) => [sv,en]));
  const t = key => copy[key][0];
  const template = document.querySelector('.project[href="#myko"]');
  const library = document.querySelector('.case-library');
  if (!template || !library) return;
  const row = template.cloneNode(true);
  row.href = '#futuregames-world';
  row.querySelector('.project-no').textContent = '17';
  row.querySelector('h3').textContent = 'Futuregames World';
  row.querySelector('.project-title p').textContent = t('meta');
  row.querySelector('.project-question').textContent = t('question');
  document.querySelector('.project-more')?.insertAdjacentElement('beforebegin',row);
  const panel = document.createElement('details');
  panel.id = 'futuregames-world';
  panel.className = 'case-card';
  panel.innerHTML = `<summary>Futuregames World</summary><div class="case-content"><section class="futuregames-case" aria-labelledby="futuregames-world-title">
    <header class="futuregames-head"><p class="futuregames-label">${t('kicker')}</p><h2 id="futuregames-world-title">Futuregames World.</h2><p>${t('intro')}</p></header>
    <figure class="futuregames-film"><button type="button" class="futuregames-film-start"><span aria-hidden="true">▶</span><strong>${t('watch')}</strong></button><video hidden controls playsinline preload="none" tabindex="0" poster="assets/cases/futuregames-world-poster.webp" aria-label="${t('filmLabel')}"><source data-src="assets/cases/futuregames-world-presentation.mp4" type="video/mp4"></video><figcaption>${t('film')}</figcaption></figure>
    <div class="futuregames-chapters"><button type="button" data-time="0">${t('overview')}</button><button type="button" data-time="52.9">${t('research')}</button><button type="button" data-time="138.967">${t('tour')}</button></div>
    <div class="futuregames-facts"><p><b>${t('clientLabel')}</b>${t('client')}</p><p><b>${t('roleLabel')}</b>${t('role')}</p><p><b>${t('outputLabel')}</b>${t('output')}</p></div>
    <section class="futuregames-section"><p class="futuregames-label">${t('problemLabel')}</p><h3>${t('problemTitle')}</h3><p>${t('problem')}</p><div class="futuregames-research"><p><strong>9/10</strong>${t('higher')}</p><p><strong>8/10</strong>${t('material')}</p><p><strong>7/10</strong>${t('feedback')}</p></div><p class="futuregames-note">${t('sample')}</p></section>
    <section class="futuregames-section"><p class="futuregames-label">${t('designLabel')}</p><h3>${t('designTitle')}</h3><p>${t('design')}</p><ol class="futuregames-flow"><li>${t('step1')}</li><li>${t('step2')}</li><li>${t('step3')}</li><li>${t('step4')}</li></ol><figure class="futuregames-figure"><img src="assets/cases/futuregames-world-publishing.webp" alt="${t('publishingAlt')}" loading="lazy" decoding="async"><figcaption>${t('publishingCaption')}</figcaption></figure></section>
    <section class="futuregames-section"><p class="futuregames-label">${t('contributionLabel')}</p><h3>${t('contributionTitle')}</h3><div class="futuregames-contribution"><article><h4>${t('arcadeTitle')}</h4><p>${t('arcade')}</p></article><article><h4>${t('unityTitle')}</h4><p>${t('unity')}</p></article><article><h4>${t('valueTitle')}</h4><p>${t('value')}</p></article></div><figure class="futuregames-figure"><img src="assets/cases/futuregames-world-development.webp" alt="${t('developmentAlt')}" loading="lazy" decoding="async"><figcaption>${t('developmentCaption')}</figcaption></figure></section>
    <section class="futuregames-section futuregames-outcome"><p class="futuregames-label">${t('nextLabel')}</p><h3>${t('nextTitle')}</h3><p>${t('next')}</p></section><p class="futuregames-note futuregames-team">${t('team')}</p>
  </section></div>`;
  library.append(panel);
  const film = panel.querySelector('video');
  const start = panel.querySelector('.futuregames-film-start');
  const play = time => {
    const source=film.querySelector('source');
    if(!source.hasAttribute('src')){
      source.src=source.dataset.src;
      film.addEventListener('loadedmetadata',()=>{film.currentTime=time},{once:true});
      start.hidden=true;
      film.hidden=false;
      film.load();
    }else film.currentTime=time;
    document.querySelectorAll('video').forEach(other=>{if(other!==film)other.pause()});
    film.focus();
    film.play().catch(()=>{});
  };
  start.addEventListener('click',()=>play(0));
  panel.querySelectorAll('[data-time]').forEach(button=>button.addEventListener('click',()=>play(Number(button.dataset.time))));
  panel.addEventListener('toggle',()=>{if(!panel.open)film.pause()});
  document.addEventListener('visibilitychange',()=>{if(document.hidden)film.pause()});
  window.addEventListener('pagehide',()=>film.pause());
})();
