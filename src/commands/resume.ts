import constants from "../constants";

export default function ResumeFn(): string {
    return `For my current CV, contact me by <a href="mailto:${constants.email}">email</a> or on <a href="${constants.linkedInURL}" rel="noopener noreferrer">LinkedIn</a>.

You can also browse my <a href="${constants.portfolioURL}" rel="noopener noreferrer">portfolio</a> and <a href="${constants.githubURL}" rel="noopener noreferrer">GitHub projects</a>.`;
}
