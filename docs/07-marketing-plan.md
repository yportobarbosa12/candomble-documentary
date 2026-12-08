# 07. Marketing plan for the Candomblé, Roots of Faith website

This plan adapts the communication plan from the thesis plan (the Lake Tahoe documentary *Winter on the Water*) to the Candomblé documentary, so the website works as a real promotion tool and as practice for the thesis. Items marked "idea" are strategic proposals to present, and do not have to be carried out.

## Main message

**Two terreiros. One faith. Roots that refuse to be erased.** Every channel points to one place: the documentary website.

## Goals

1. Raise awareness of Candomblé as a living religion and of the religious intolerance its followers face.
2. Get the film used in university classes (journalism, religious studies, anthropology, Latin American and African diaspora studies).
3. Reach film festivals and programs that welcome documentaries about faith, identity and human rights (idea, festivals to be chosen after checking each festival's rules).

## Audiences

| Level | Who | Why they care | What we want them to do |
|---|---|---|---|
| Primary | University faculty and students in journalism, religious studies, anthropology, Latin American and African diaspora studies, communication | The film is short, ready for class and comes with a discussion guide | Faculty request the film for class |
| Secondary | Brazilian and Afro-Brazilian communities, followers of Afro-Brazilian religions, interfaith and human rights groups | The film shows their reality with respect and speaks about intolerance | Watch the trailer, visit the website, share |
| Third | Viewers of documentaries and festival programmers | A strong subject, two places and a main character that is the religion itself | Watch the film and consider it for festivals |

## Strategy with the PESO model

| Type | What will be done | Where it lives on the site |
|---|---|---|
| Owned | Documentary website, trailer, poster, educator page, learn page | `index.html`, `educators.html`, `learn.html`, `team.html` |
| Shared | Trailer and poster on partner social accounts; partner toolkit shared with partners | `toolkit.html` (captions, poster, tracked links) |
| Earned | University news story about the film; pitch to local and Brazilian community media; festival selections (idea) | Press section in `index.html` |
| Paid | A small boosted post at launch, only if there is a budget (idea) | Uses a tracked link from the toolkit |

## Website pages (adapted from the thesis plan)

| Thesis plan page | Candomblé site page | Status |
|---|---|---|
| The film: summary, trailer, poster | `index.html`: synopsis, trailer button, poster figure | Built. Needs trailer and poster files |
| The team | `team.html`: Miguel Rosas, Júnior, the community and the director | Built. Needs photos, roles and bios |
| The science, explained simply | `learn.html`: what Candomblé is, glossary, the two places, religious freedom, background PDF | Built. Facts should be checked against the film's sources |
| For educators: discussion guide, PDF, request form | `educators.html`: discussion guide PDF, background guide PDF, questions, private link request form | Built. Needs a form service or email set in `js/config.js` |

## Partner toolkit

A ready-to-use kit for partners who already have an audience, such as the university, its journalism school and departments, community organizations and the terreiros themselves (with their permission). It contains the trailer, the poster, short captions for Instagram, LinkedIn and newsletters, and a tracked website link. Page: `toolkit.html`.

## Educator access

The discussion guide and the background guide are open to everyone. Faculty who want to show the full film fill out the form on `educators.html` and receive a private link. Each request is recorded (course, department, institution, date, number of students) so the filmmaker knows how many faculty and which departments use the film. A short feedback form after class is part of the process (link to be added).

## Festivals

Many festivals do not accept films that are already online. Until the festival run is over, only the trailer is public on YouTube, social media and the website. The full film is shared only through private links. This is stated on the Educators page and in the Screenings section of the home page. Each festival's rules must be checked when the festival list is made.

## Launch steps

Each step gives a new reason to talk about the film.

1. Trailer on YouTube, plus a social post with the trailer and then the poster
2. University news story with the poster and trailer
3. Partner toolkit and a short email pitch to community media with the trailer and the story behind the film
4. Educator requests open
5. Festival submissions (idea)

## Measurement

Each channel gets its own tracked link, called a UTM (a short code at the end of a link that shows which channel each visitor came from). The link builder is on `toolkit.html`. Google Analytics 4 shows which channel brings the most visitors once the measurement ID is added to `js/config.js`. Analytics only load after the visitor accepts a short notice, and the site works the same if they decline.

| Goal | What will be measured | Target |
|---|---|---|
| Awareness | Website visits by channel, trailer plays, guide downloads | To be set with the professor or committee |
| Use in classes | Faculty requests and departments, feedback form after class | To be set with the professor or committee |
| Festivals | Submissions and selections | To be set with the professor or committee |

Events recorded when analytics are on: `video_open`, `file_download`, `educator_request`, `contact_message`, `toolkit_copy`.

## Open decisions

- Whether the film will go to festivals, which decides how long only the trailer stays public
- Which partners will be invited and who gives permission for the terreiros to be named
- The real contact email, trailer link and Google Analytics ID in `js/config.js`
- A form service for educator requests (for example Formspree), or keep the email option
