/* Toggle Dark Mode */
document.addEventListener('DOMContentLoaded', () => {
    const savedTheme = localStorage.getItem('theme') || 'light';
    applyTheme(savedTheme);

    // Attach event listener for dark mode toggle
    const darkModeToggle = document.querySelector('.toggle-darkmode');
    darkModeToggle.addEventListener('click', () => {
        const currentTheme = document.documentElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        applyTheme(newTheme);
    });

    function applyTheme(theme) {
        document.documentElement.setAttribute('data-theme', theme);
        localStorage.setItem('theme', theme);
        updateIconVisibility(theme);
    }

    function updateIconVisibility(theme) {
        const iconSun = document.querySelector('.icon-sun');
        const iconMoon = document.querySelector('.icon-moon');

        iconSun.classList.toggle('hidden', theme === 'dark');
        iconMoon.classList.toggle('hidden', theme !== 'dark');
    }
});

/* Toggle Sidebar */
document.addEventListener('DOMContentLoaded', () => {
    const sidebar = document.getElementById('left-column');
    const expandIcon = document.getElementById('expand-icon');
    const collapseIcon = document.getElementById('collapse-icon');

    expandIcon.addEventListener('click', () => {
      sidebar.classList.remove('collapsed');
      sidebar.classList.add('expanded');
      expandIcon.classList.remove('show');
      sidebar.setAttribute('aria-expanded', 'true');
    });

    collapseIcon.addEventListener('click', () => {
      sidebar.classList.remove('expanded');
      sidebar.classList.add('collapsed');
      expandIcon.classList.add('show');
      sidebar.setAttribute('aria-expanded', 'false');
    });
});


/* Toggle Navigation Folders */
document.addEventListener("DOMContentLoaded", function () {
    const navigation = document.getElementById("navigation");

    function initializeFolderStates() {
        const folders = document.querySelectorAll(".folder");

        folders.forEach(folder => {
            const id = folder.getAttribute("data-id");
            const isOpen = localStorage.getItem(`folder-${id}`) === "true";
            const content = folder.querySelector("ul");

            if (content) {
                if (folder.classList.contains("active") || folder.classList.contains("activeParent")) {
                    folder.classList.add("open");
                } else if (isOpen) {
                    folder.classList.add("open");
                } else {
                    folder.classList.remove("open");
                }

                // Ensure nested folders inside this folder are closed unless active
                const nestedFolders = content.querySelectorAll(".folder");
                nestedFolders.forEach(nestedFolder => {
                    if (!nestedFolder.classList.contains("active") && !nestedFolder.classList.contains("activeParent")) {
                        nestedFolder.classList.remove("open");
                    }
                });
            }
        });

        navigation.classList.add("visible");
    }

    function toggleFolder(event) {
        const toggle = event.target.closest(".folder-toggle");
        console.info(toggle);
        if (!toggle) return;

        const folder = toggle.closest(".folder");
        const id = folder.getAttribute("data-id");
        const content = folder.querySelector("ul");

        if (content) {
            const isOpen = folder.classList.toggle("open");
            localStorage.setItem(`folder-${id}`, isOpen);
        }
    }

    // Initialize the folder states on page load
    initializeFolderStates();

    // Listen for clicks to toggle folders
    navigation.addEventListener("click", toggleFolder);
});


/* Content Navigation */
window.addEventListener("load", () => {
    const article = document.querySelector("main");

    if (article) {
        const headings = Array.from(article.querySelectorAll("h1[id], h2[id], h3[id], h4[id], h5[id], h6[id]"));
        const navContainer = document.getElementById("content-nav");

        const tocFragment = document.createDocumentFragment();

        // Populate navigation with links
        headings.forEach(heading => {
            const link = document.createElement("a");
            link.href = `#${heading.id}`;
            link.className = `db link f6 pv2 indent-${heading.tagName.toLowerCase()}`;
            link.textContent = heading.textContent;
            tocFragment.appendChild(link);
        });

        navContainer.appendChild(tocFragment);

        // Function to update the active link based on the first visible heading
        const updateActiveLink = () => {
            const firstVisibleHeading = headings.find(heading => {
                const rect = heading.getBoundingClientRect();
                return rect.top >= 0 && rect.bottom <= window.innerHeight;
            });

            document.querySelectorAll("#content-nav a.visible").forEach(link => link.classList.remove("visible"));

            if (firstVisibleHeading) {
                const activeLink = document.querySelector(`a[href="#${firstVisibleHeading.id}"]`);
                if (activeLink) activeLink.classList.add("visible");
            }
        };

        // Run on scroll and on initial load
        window.addEventListener("scroll", updateActiveLink);
        updateActiveLink();
    }
});
