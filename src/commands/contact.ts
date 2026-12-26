import constants from "../constants";

export default function ContactFn(): string {
    return `Email: <a href="mailto:${constants.email}">${constants.email}</a>
LinkedIn: <a href="${constants.linkedInURL}" rel="noopener noreferrer">Tolulope Olagunju</a>
GitHub: <a href="${constants.githubURL}" rel="noopener noreferrer">Powerisinschool</a>
Portfolio: <a href="${constants.portfolioURL}" rel="noopener noreferrer">tolu.olagunju.ng</a>`;
}
