import constants from "../constants";

export default function AboutFn(): string {
    return `<span class="highlight">Hi, I'm Tolulope Olagunju.</span>
I'm a Computer Science student at the University of London, based in Lagos, Nigeria.

I enjoy building web applications, developer tooling and systems software. My current work includes an experimental browser layout and rendering engine in Rust, along with contributions to open-source projects.

Type projects to see selected work, or visit my <a href="${constants.portfolioURL}" rel="noopener noreferrer">portfolio</a>.`;
}
