import "./About.css";

export function About() {
    return (
        <div className="About">
            <h1>About</h1>

            <h2>The system</h2>
            <p>
                Lavi Chat is a ChatGPT-style website. You write a message, the chat answers, and you can keep
                going in the same conversation: every reply takes the whole conversation so far into account.
                The New chat button starts a fresh conversation.
            </p>
            <p>
                Every conversation is saved in a MySQL database. Each conversation has its own unique id, and
                each message records whether the user or the chat wrote it.
            </p>

            <h2>How it's built</h2>
            <dl>
                <dt>Frontend</dt>
                <dd>React with TypeScript (Vite), React Router, Axios</dd>
                <dt>Backend</dt>
                <dd>Python REST API with FastAPI</dd>
                <dt>Database</dt>
                <dd>MySQL</dd>
                <dt>AI</dt>
                <dd>Google Gemini, called only from the server through the OpenAI Python library (Gemini supports the OpenAI API format). The API key is kept in the server's .env file and never reaches the browser.</dd>
            </dl>

            <h2>The developer</h2>
            <p>
                Built by <strong>Roei Lavi</strong> as Project 4 of the Full Stack Web Developer course at John Bryce.
            </p>
        </div>
    );
}
