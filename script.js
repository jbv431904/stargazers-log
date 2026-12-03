const repositoryList = document.querySelector("#repository-list");
const listStatus = document.querySelector("#list-status");

async function loadRepositories() {
  try {
    const response = await fetch("./events.json");
    if (!response.ok) {
      throw new Error(`Request failed with status ${response.status}`);
    }

    const repositories = await response.json();
    if (!Array.isArray(repositories)) {
      throw new Error("Repository data must be a JSON array.");
    }

    const fragment = document.createDocumentFragment();
    for (const repository of repositories) {
      const item = document.createElement("li");
      item.className = "repository-card";

      const title = document.createElement("h3");
      const link = document.createElement("a");
      link.href = repository.url;
      link.textContent = `${repository.owner}/${repository.name}`;
      title.append(link);
      item.append(title);

      if (repository.description) {
        const description = document.createElement("p");
        description.className = "repository-description";
        description.textContent = repository.description;
        item.append(description);
      }

      if (repository.starredAt) {
        const date = document.createElement("time");
        date.className = "repository-date";
        date.dateTime = repository.starredAt;
        date.textContent = `Starred on ${repository.starredAt}`;
        item.append(date);
      }

      fragment.append(item);
    }

    repositoryList.replaceChildren(fragment);
    listStatus.textContent = repositories.length
      ? `${repositories.length} repositories`
      : "No starred repositories yet.";
  } catch (error) {
    listStatus.textContent = "Could not load starred repositories.";
    console.error("Could not load events.json:", error);
  }
}

loadRepositories();
