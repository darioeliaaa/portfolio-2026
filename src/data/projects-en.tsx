// La versione inglese dei progetti: frase breve, categoria e, per quattro progetti
// principali, il testo completo. Gli altri in inglese mostrano il testo italiano
// con un avviso (vedi project-detail.tsx).
import type { ReactNode } from "react";

export type ProjectEn = { lead: string; category: string; title?: string; content?: ReactNode };

export const PROJECTS_EN: Record<string, ProjectEn> = {
    gotcha: {
        lead: "A code reviewer made of AI agents that reports a bug only when it can prove it with a test.",
        category: "Bachelor's thesis · Multi-agent code review",
        get content() {
            return (
                <div>
                    <p className="pd-lead">A code reviewer made of AI agents that reports a bug only when it can prove it with a test.</p>
                    <p>
                        <strong>Status: work in progress.</strong>{" "}Gotcha is my bachelor&apos;s thesis project, started in
                        November 2026. This page describes the complete system as it will be; at the bottom you&apos;ll find
                        where I am. The code goes public when the thesis is done, screenshots will come with the dashboard.
                    </p>
                    <p>
                        It&apos;s a system of AI agents that reviews GitHub pull requests the way a colleague would: it reads the
                        changes, looks for bugs and leaves comments on the right lines. The difference is that it doesn&apos;t
                        trust its impressions. Before reporting a bug, it has to prove it.
                    </p>

                    <h3>The problem</h3>
                    <p>
                        The simplest AI review tools read the code and comment, but they often flag problems that aren&apos;t
                        there. If fifteen out of twenty comments are false alarms, after a while nobody reads them, and the right
                        ones get lost too. Finding possible bugs is easy: proving the real ones is the hard part.
                    </p>

                    <h3>The idea: no report without proof</h3>
                    <p>
                        For every suspected bug an agent writes a test that should fail if the bug is really there, and runs it
                        in an isolated Docker container with no network access. If the test fails, the bug is proven and reaches
                        the developer together with its proof: test name, file, line and output. If the test doesn&apos;t fail,
                        the report is dropped before it reaches anyone. The result is fewer comments, but each one can be checked
                        in a minute.
                    </p>
                    <p>
                        That&apos;s where the name comes from: developers call sneaky bugs <em>gotchas</em>. The tagline is{" "}
                        <strong>Gotcha. Here&apos;s the proof.</strong>
                    </p>

                    <h3>How a review works</h3>
                    <ol>
                        <li><strong>A pull request is opened</strong>{" "}and a GitHub Action starts on its own, no server of mine needed. Or I start it by hand from the dashboard, pasting the PR link.</li>
                        <li><strong>The Coordinator</strong>{" "}reads the change and makes a plan: which specialists are needed, which files to focus on, how many suspects to dig into.</li>
                        <li><strong>The Analyst and the specialists</strong>{" "}look for bugs, edge cases and vulnerabilities, and produce a list of suspects.</li>
                        <li><strong>The Tester</strong>{" "}writes a test for each suspect and runs it in the sandbox. If the test breaks because of its own mistake, it fixes it and tries again.</li>
                        <li><strong>The Judge</strong>{" "}looks at the evidence and decides: proven bug, dropped, or not enough evidence, in which case the suspect goes back.</li>
                        <li><strong>The Fixer</strong>{" "}decides whether the bug is small enough to suggest a fix.</li>
                        <li><strong>The Writer</strong>{" "}writes the comments on the PR, each with its proof, plus a summary of the decisions taken.</li>
                    </ol>

                    <h3>The nine agents</h3>
                    <p>Six of them take autonomous decisions that change the course of the review. The first four are the core, and I&apos;m building them first.</p>
                    <ul>
                        <li><strong>Coordinator:</strong>{" "}decides which specialists to activate and where to focus. Its plan sets the path of the whole review.</li>
                        <li><strong>Analyst:</strong>{" "}chooses on its own which files and functions to open, when it has enough context and what to flag.</li>
                        <li><strong>Tester:</strong>{" "}writes and runs tests in the sandbox, fixes them if they&apos;re wrong and decides whether the bug is proven, not reproducible or not testable.</li>
                        <li><strong>Judge:</strong>{" "}keeps, drops or sends back each report, sets its severity and decides whether to request changes on the PR.</li>
                        <li><strong>Security:</strong>{" "}uses Bandit and tells real vulnerabilities from false alarms; for doubtful ones it asks the Tester for proof.</li>
                        <li><strong>Fixer:</strong>{" "}decides whether a bug is small enough to fix, and writes down why either way.</li>
                        <li><strong>Quality:</strong>{" "}readability, duplication and complexity, filtering the Ruff warnings that actually matter.</li>
                        <li><strong>Writer:</strong>{" "}groups and writes the PR comments, with the proof next to each.</li>
                        <li><strong>Docs:</strong>{" "}checks that comments and README still match the code.</li>
                    </ul>

                    <h3>Agents that really decide</h3>
                    <p>
                        A chain of prompts in a row is not an agent system. My rule: an agent makes a real choice when its result
                        changes what happens next, meaning which path the system takes, which tool it uses or whether a step is
                        repeated. In CrewAI I get there like this:
                    </p>
                    <ul>
                        <li><strong>Tool choice:</strong>{" "}each agent reasons, acts and observes the result, and decides on its own what to call and when to stop.</li>
                        <li><strong>Decisions that drive the flow:</strong>{" "}the Coordinator&apos;s plan and the Judge&apos;s verdict come out as structured data (Pydantic), and a Flow router picks the branch to follow.</li>
                        <li><strong>Loops:</strong>{" "}the Judge can send a suspect back, the Tester can retry a test.</li>
                        <li><strong>Delegation:</strong>{" "}an agent can ask another for help, for example Security asking the Tester for proof.</li>
                    </ul>
                    <p>To keep autonomy from running forever, the code only keeps hard limits: maximum rounds per loop, attempts per test and model calls per review.</p>

                    <h3>Fixes, only for small bugs</h3>
                    <p>
                        When a bug is small, Gotcha also suggests the fix. &quot;Small&quot; means it fits in a few lines of a
                        single function and doesn&apos;t change how that function is used by the rest of the code. The agent
                        decides, but two conditions are checked by the code by rerunning the tests in the sandbox: the test that
                        proved the bug must now pass, and all existing tests must keep passing. If either fails, the fix
                        doesn&apos;t go out, however sure the agent was.
                    </p>
                    <p>The fix is never applied on its own: it shows up on the PR as a GitHub <em>suggested change</em>, and the author accepts it with one click or ignores it.</p>

                    <h3>The decision log</h3>
                    <p>
                        Every autonomous choice is logged with its reason, even when the agents decide to do nothing: the
                        Coordinator&apos;s plan, dropped suspects, the Judge&apos;s verdicts, fixes proposed and fixes given up
                        (&quot;touches three files&quot;, &quot;two tests fail with the fix&quot;). The Flow code writes it, not
                        an agent, so it can&apos;t be forgotten. The PR gets a summary, the dashboard has it in full.
                    </p>

                    <h3>Architecture</h3>
                    <ul>
                        <li><strong>One review engine</strong>{" "}(a CrewAI Flow with its agents), used two ways: automatically inside the GitHub Action on every PR, and by hand from the dashboard.</li>
                        <li><strong>Docker sandbox</strong>{" "}with no network and time and memory limits, because the Tester runs code that isn&apos;t mine. The same container runs on my Mac and on GitHub Actions.</li>
                        <li><strong>One model per agent:</strong>{" "}each agent can use a different provider (OpenRouter, Groq, Gemini, Mistral) to spread the free-tier limits, chosen from a single config file. For development I use Ollama locally, with an 8-billion-parameter model.</li>
                        <li><strong>FastAPI backend</strong>{" "}and <strong>React dashboard</strong>{" "}with review history, live reviews, statistics (including comments accepted or rejected by developers) and manual runs.</li>
                        <li><strong>All free:</strong>{" "}free-tier or local models, GitHub Actions, SQLite. It starts with a single command thanks to Docker Compose.</li>
                    </ul>

                    <h3>Where I am</h3>
                    <p>
                        The first three agents already work together from the command line, on small sample Python projects:
                        the Analyst looks for suspects, the Tester writes a test and runs it in the Docker sandbox with no
                        network, the Judge decides whether the proof holds.
                    </p>
                    <p>
                        I got there starting from an experiment, which confirmed the starting point: I had three versions of a checker agent rate the same text, three times each,
                        changing only the instructions. Changing the agent&apos;s character from &quot;critical&quot; to
                        &quot;enthusiastic&quot; doesn&apos;t move the verdict; giving it precise criteria lowers it slightly,
                        and the model doesn&apos;t apply them consistently. A checker made only of instructions isn&apos;t
                        reliable. That&apos;s why in Gotcha the check goes through tests, which give a verifiable answer.
                    </p>
                    <p>
                        The next milestone is letting the agents choose the path of the review, which today is fixed in the
                        code. Then come the other agents one at a time, the GitHub Action and the dashboard.
                    </p>

                    <h3>Stated limits</h3>
                    <p>
                        Gotcha uses language models on free tiers, which may keep the data they receive: that&apos;s why I only
                        try it on sample or already public code, never on private code. For now it targets Python projects.
                    </p>
                </div>
            );
        },
    },

    apebee: {
        lead: "An online shop for Beyblade X and trading cards imported from Japan, run by the client from a Google Sheet.",
        category: "E-commerce",
        get content() {
            return (
                <div>
                    <p className="pd-lead">An online shop for Beyblade X and trading cards imported from Japan, run by the client from a Google Sheet.</p>
                    <p>
                        I built the online shop for ApeBee Store, which imports Takara Tomy Beyblade X and card games from Japan.
                        The starting point was simple: whoever runs the shop shouldn&apos;t have to learn a new admin panel. So
                        everything starts from a Google Sheet: products, prices, photos, pre-orders, banners and reviews are
                        changed there and the site updates itself.
                    </p>

                    <h3>What the site does</h3>
                    <ul>
                        <li><strong>Catalogue:</strong>{" "}products grouped by line, with filters, sorting, search and a page for each product.</li>
                        <li><strong>Orders:</strong>{" "}cart and checkout with delivery in Italy, Europe, worldwide or in person. The order lands in the sheet, the customer gets an email with a link to the summary and the conversation continues on WhatsApp.</li>
                        <li><strong>Pre-orders:</strong>{" "}a dedicated page with release dates for upcoming items.</li>
                        <li><strong>Rewards:</strong>{" "}the app&apos;s reward codes are redeemed right in the order.</li>
                        <li><strong>Reviews:</strong>{" "}customers leave a review with a photo. The photo is shrunk in the browser and saved to Google Drive, and the review appears only once approved.</li>
                        <li><strong>Two languages:</strong>{" "}Italian and English, with translated URLs (<code>/catalogo</code> → <code>/en/catalogue</code>).</li>
                        <li><strong>Light and dark theme.</strong></li>
                    </ul>

                    <h3>Architecture and stack</h3>
                    <ul>
                        <li><strong>Frontend:</strong>{" "}Next.js (App Router) with prebuilt pages refreshed every 5 minutes, so the site is fast but always shows the sheet&apos;s data. Hosted on Vercel with a custom domain.</li>
                        <li><strong>Data:</strong>{" "}the catalogue is read from the Google Sheet with a read-only service account. A protected check page flags badly written rows before they reach the site.</li>
                        <li><strong>Orders and reviews:</strong>{" "}go through a site API that validates the data and blocks bots, then reach a Google Apps Script that writes them to the sheet and sends the emails.</li>
                        <li><strong>SEO:</strong>{" "}structured data for products, shop and FAQ, a sitemap with both languages, hreflang and social previews.</li>
                        <li><strong>Server-side checks:</strong>{" "}every order is checked again against the current catalogue, and repeated submissions from the same address are limited.</li>
                    </ul>
                </div>
            );
        },
    },

    tripify: {
        lead: "An enterprise platform for planning trips and managing bookings, built as a team.",
        category: "Enterprise travel app",
        get content() {
            return (
                <div>
                    <p className="pd-lead">An enterprise platform for planning trips and managing bookings, built as a team.</p>
                    <p>
                        A university enterprise project built between April and September in a team of 4. Tripify covers planning and
                        organising complex itineraries end to end, with a microservice backend and a native mobile client.
                    </p>

                    <h3>Microservice backend</h3>
                    <ul>
                        <li><strong>Services:</strong> Spring Boot on Java 17 and Maven, with Spring Cloud Gateway as the single entry point for clients.</li>
                        <li><strong>Data:</strong> Spring Data JPA on PostgreSQL for complex relational entities (flights, hotels, bookings, users).</li>
                        <li><strong>Security:</strong> OAuth2/OIDC with Keycloak as the authorization server, for centralised authentication across all services.</li>
                        <li><strong>Communication:</strong> synchronous REST via Feign, asynchronous messaging with RabbitMQ and real-time updates via WebSocket/STOMP.</li>
                        <li><strong>Infrastructure:</strong> containerised with Docker Compose and exposed over HTTPS through a Cloudflare tunnel.</li>
                    </ul>

                    <h3>Native mobile client</h3>
                    <p>
                        A native Android app in Kotlin and Jetpack Compose, with Retrofit/OkHttp towards the gateway, AppAuth for
                        OIDC sign-in and DataStore for storing preferences and tokens locally.
                    </p>

                    <h3>Working as a team</h3>
                    <p>
                        Working in a group of 4 took tight coordination, a well-structured Git flow and a strict split of tasks
                        between backend, mobile and infrastructure.
                    </p>
                </div>
            );
        },
    },

    ohima: {
        lead: "The website of a real pizzeria, where every pizza on the menu is drawn by code from its toppings.",
        category: "Website for a pizzeria",
        get content() {
            return (
                <div>
                    <p className="pd-lead">The website of a real pizzeria, where every pizza on the menu is drawn by code from its toppings.</p>
                    <p>
                        Ohimà Che Pizza! is a real client, and the site is live at ohimachepizza.it. Visitors find what they want
                        from a pizzeria: what&apos;s on the menu, how much it costs and where it is.
                    </p>

                    <h3>What visitors find</h3>
                    <ul>
                        <li><strong>A pizza that comes together as you scroll:</strong>{" "}the section stays still on screen while the pizza is made in front of you, from the dough to the oven.</li>
                        <li><strong>The full menu:</strong>{" "}split into six categories, with a search by topping that works even without accents.</li>
                        <li><strong>Drawn pizzas:</strong>{" "}instead of photos there&apos;s a drawing generated from the toppings listed on the menu.</li>
                        <li><strong>A version made for phones:</strong>{" "}with its own navigation bar at the bottom, within thumb&apos;s reach.</li>
                    </ul>

                    <h3>How it&apos;s built</h3>
                    <p>
                        It&apos;s all front end: Angular and TypeScript, published on Vercel. The menu lives in a file of the site,
                        so there are no servers or databases to maintain.
                    </p>
                </div>
            );
        },
    },
    moneymind: {
        lead: "An app to keep everyday money in order and try investing without risk, with real market prices.",
        category: "Personal finance & trading",
    },
    wavely: { lead: "A desktop app for listening to music, with an interface built from scratch in JavaFX.", category: "Music streaming" },
    bulloneco: { lead: "A desktop management app to optimise a hardware store's stock and operations.", category: "Hardware store management" },
    portfolio: {
        lead: "My digital business card, second edition: it opens with a 3D MacBook saying hi.",
        category: "Personal portfolio",
        title: "Dario Elia - Portfolio",
    },
    ottone: {
        lead: "A workshop for custom bicycle frames, with a 3D configurator that rebuilds the real geometry for every size.",
        category: "Advanced e-commerce · Case study",
        title: "Ottone — Frames in Novi Ligure",
    },
    piccantomane: { lead: "A complete online shop for a producer of Calabrian hot sauces.", category: "E-commerce · Case study" },
    sidero: {
        lead: "A bilingual company website for an export-minded winery.",
        category: "Company website · Case study",
        title: "Sìdero — Winery in Cirò",
    },
    pelaggi: {
        lead: "A showcase website for a farm with its own olive mill.",
        category: "Showcase website · Case study",
        title: "Family Farm",
    },
    trediciTattoo: {
        lead: "A multi-page showcase website for an independent tattoo studio.",
        category: "Showcase website · Case study",
        title: "TREDICI — Tattoo Studio",
    },
    unaNotteDiStelle: {
        lead: "A landing page for an imaginary stargazing event.",
        category: "Landing page · Case study",
        title: "A Night of Stars",
    },
};
