(function () {
  'use strict';

  /**
   * Normalize Spanish text by stripping diacritical marks and lowercasing.
   * Example: "Lógica Matemática" -> "logica matematica"
   */
  function normalizeText(value) {
    if (typeof value !== 'string') {
      return '';
    }
    return value
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase();
  }

  /**
   * Validate that a URL is a safe relative path, hash, or http(s) URL.
   */
  function isSafeUrl(url) {
    if (typeof url !== 'string') {
      return false;
    }
    var trimmed = url.trim();
    if (!trimmed) {
      return false;
    }
    if (trimmed.charAt(0) === '/' || trimmed.charAt(0) === '#') {
      return true;
    }
    try {
      var parsed = new URL(trimmed, window.location.origin);
      return parsed.protocol === 'http:' || parsed.protocol === 'https:';
    } catch (err) {
      return false;
    }
  }

  /**
   * 1. Interactive 01-08 Semester Switcher (Homepage)
   */
  function initSemesterSwitcher() {
    var tabs = Array.prototype.slice.call(
      document.querySelectorAll('[data-semester-tab]')
    );
    var panels = Array.prototype.slice.call(
      document.querySelectorAll('[data-semester-panel]')
    );

    if (tabs.length === 0 || panels.length === 0) {
      return;
    }

    function activateSemester(semesterId, shouldFocus) {
      var target = String(semesterId);
      var matchedTab = null;

      tabs.forEach(function (tab) {
        var isActive = tab.getAttribute('data-semester-tab') === target;
        tab.classList.toggle('is-active', isActive);
        tab.setAttribute('aria-selected', isActive ? 'true' : 'false');
        tab.setAttribute('tabindex', isActive ? '0' : '-1');
        if (isActive) {
          matchedTab = tab;
        }
      });

      panels.forEach(function (panel) {
        var isMatch = panel.getAttribute('data-semester-panel') === target;
        panel.hidden = !isMatch;
      });

      if (shouldFocus && matchedTab) {
        matchedTab.focus();
      }
    }

    // Ensure initial ARIA/tabindex state is synchronized with the active tab
    var initialTab =
      tabs.find(function (tab) {
        return (
          tab.classList.contains('is-active') ||
          tab.getAttribute('aria-selected') === 'true'
        );
      }) || tabs[0];

    if (initialTab) {
      activateSemester(initialTab.getAttribute('data-semester-tab'), false);
    }

    tabs.forEach(function (tab) {
      tab.addEventListener('click', function () {
        var semesterId = tab.getAttribute('data-semester-tab');
        if (semesterId !== null) {
          activateSemester(semesterId, false);
        }
      });
    });

    var tabList =
      document.querySelector('.semester-tabs') || tabs[0].parentElement;

    if (tabList) {
      tabList.addEventListener('keydown', function (event) {
        var currentTab = event.target.closest
          ? event.target.closest('[data-semester-tab]')
          : null;
        if (!currentTab) {
          return;
        }

        var currentIndex = tabs.indexOf(currentTab);
        if (currentIndex === -1) {
          return;
        }

        var nextIndex = null;
        if (event.key === 'ArrowRight') {
          nextIndex = (currentIndex + 1) % tabs.length;
        } else if (event.key === 'ArrowLeft') {
          nextIndex = (currentIndex - 1 + tabs.length) % tabs.length;
        } else if (event.key === 'Home') {
          nextIndex = 0;
        } else if (event.key === 'End') {
          nextIndex = tabs.length - 1;
        }

        if (nextIndex !== null) {
          event.preventDefault();
          var nextSemester = tabs[nextIndex].getAttribute('data-semester-tab');
          if (nextSemester !== null) {
            activateSemester(nextSemester, true);
          }
        }
      });
    }
  }

  /**
   * 2. Quick-Search Modal (Ctrl+K / Cmd+K)
   */
  function initSearchModal() {
    var modal = document.getElementById('search-modal');
    var input = document.getElementById('search-input');
    var resultsList = document.getElementById('search-results');

    if (!modal || !input || !resultsList) {
      return;
    }

    var openTriggers = document.querySelectorAll('[data-search-open]');
    var closeTriggers = modal.querySelectorAll('[data-search-close]');
    var searchUrl =
      modal.dataset.searchUrl || modal.getAttribute('data-search-url') || '';

    var searchIndex = null;
    var fetchPromise = null;
    var currentMatches = [];
    var selectedIndex = -1;
    var lastFocusedElement = null;

    function clearResults() {
      while (resultsList.firstChild) {
        resultsList.removeChild(resultsList.firstChild);
      }
      input.removeAttribute('aria-activedescendant');
    }

    function renderStatusMessage(message) {
      clearResults();
      currentMatches = [];
      selectedIndex = -1;

      var li = document.createElement('li');
      li.className = 'search-modal__empty';
      li.setAttribute('role', 'status');
      li.textContent = message;
      resultsList.appendChild(li);
    }

    function updateSelectedResult(shouldScroll) {
      var options = resultsList.querySelectorAll('li[role="option"]');
      var activeId = '';

      options.forEach(function (li, idx) {
        var isSelected = idx === selectedIndex;
        li.setAttribute('aria-selected', isSelected ? 'true' : 'false');

        var link = li.querySelector('.search-result-item');
        if (link) {
          link.classList.toggle('is-selected', isSelected);
          if (isSelected) {
            activeId = li.id || '';
            if (shouldScroll && typeof link.scrollIntoView === 'function') {
              link.scrollIntoView({ block: 'nearest' });
            }
          }
        }
      });

      if (activeId) {
        input.setAttribute('aria-activedescendant', activeId);
      } else {
        input.removeAttribute('aria-activedescendant');
      }
    }

    function filterPages(rawQuery) {
      if (!Array.isArray(searchIndex)) {
        return [];
      }

      var trimmed = rawQuery.trim();
      var normQuery = normalizeText(trimmed);

      if (!normQuery) {
        return searchIndex.slice(0, 6);
      }

      var terms = normQuery.split(/\s+/).filter(Boolean);
      var scored = [];

      searchIndex.forEach(function (item, idx) {
        var matchesAllTerms = terms.every(function (term) {
          return (
            item._normTitle.indexOf(term) !== -1 ||
            item._normParent.indexOf(term) !== -1 ||
            item._normGrandParent.indexOf(term) !== -1 ||
            item._normExcerpt.indexOf(term) !== -1
          );
        });

        if (!matchesAllTerms) {
          return;
        }

        var score = 0;

        if (item._normTitle === normQuery) {
          score += 120;
        } else if (item._normTitle.indexOf(normQuery) === 0) {
          score += 75;
        } else if (item._normTitle.indexOf(normQuery) !== -1) {
          score += 45;
        }

        terms.forEach(function (term) {
          if (item._normTitle.indexOf(term) !== -1) {
            score += 25;
          }
          if (item._normParent.indexOf(term) !== -1) {
            score += 10;
          }
          if (item._normGrandParent.indexOf(term) !== -1) {
            score += 6;
          }
          if (item._normExcerpt.indexOf(term) !== -1) {
            score += 3;
          }
        });

        scored.push({ item: item, score: score, order: idx });
      });

      scored.sort(function (a, b) {
        if (b.score !== a.score) {
          return b.score - a.score;
        }
        return a.order - b.order;
      });

      return scored.slice(0, 12).map(function (entry) {
        return entry.item;
      });
    }

    function renderResults(rawQuery) {
      if (!Array.isArray(searchIndex)) {
        return;
      }

      var matches = filterPages(rawQuery);
      currentMatches = matches;

      if (matches.length === 0) {
        var trimmed = rawQuery.trim();
        renderStatusMessage(
          trimmed
            ? 'No se encontraron resultados para "' + trimmed + '".'
            : 'No hay páginas disponibles en el índice.'
        );
        return;
      }

      clearResults();
      selectedIndex = 0;

      var fragment = document.createDocumentFragment();

      matches.forEach(function (item, idx) {
        var li = document.createElement('li');
        li.setAttribute('role', 'option');
        li.id = 'search-result-' + idx;
        li.setAttribute('aria-selected', idx === 0 ? 'true' : 'false');

        var link = document.createElement('a');
        link.className =
          idx === 0 ? 'search-result-item is-selected' : 'search-result-item';
        link.setAttribute('href', item.url);

        var titleEl = document.createElement('div');
        titleEl.className = 'search-result-item__title';
        titleEl.textContent = item.title;
        link.appendChild(titleEl);

        var metaParts = [];
        if (item.grand_parent) {
          metaParts.push(item.grand_parent);
        }
        if (item.parent) {
          metaParts.push(item.parent);
        }

        if (metaParts.length > 0) {
          var metaEl = document.createElement('div');
          metaEl.className = 'search-result-item__meta';
          metaEl.textContent = metaParts.join(' / ');
          link.appendChild(metaEl);
        }

        if (item.excerpt) {
          var excerptEl = document.createElement('div');
          excerptEl.className = 'search-result-item__excerpt';
          excerptEl.textContent = item.excerpt;
          link.appendChild(excerptEl);
        }

        link.addEventListener('mouseenter', function () {
          if (selectedIndex !== idx) {
            selectedIndex = idx;
            updateSelectedResult(false);
          }
        });

        li.appendChild(link);
        fragment.appendChild(li);
      });

      resultsList.appendChild(fragment);
      updateSelectedResult(false);
    }

    function loadSearchIndex() {
      if (Array.isArray(searchIndex)) {
        return Promise.resolve(searchIndex);
      }

      if (fetchPromise) {
        return fetchPromise;
      }

      if (!searchUrl) {
        renderStatusMessage(
          'No se configuró la ruta del índice de búsqueda.'
        );
        return Promise.resolve(null);
      }

      renderStatusMessage('Cargando índice de búsqueda…');

      fetchPromise = fetch(searchUrl, {
        headers: { Accept: 'application/json' }
      })
        .then(function (response) {
          if (!response.ok) {
            throw new Error('HTTP ' + response.status);
          }
          return response.json();
        })
        .then(function (data) {
          if (!Array.isArray(data)) {
            throw new Error('Formato de índice inválido');
          }

          searchIndex = data
            .filter(function (entry) {
              return (
                entry &&
                typeof entry.title === 'string' &&
                entry.title.trim() !== '' &&
                isSafeUrl(entry.url)
              );
            })
            .map(function (entry) {
              var title = entry.title.trim();
              var parent =
                typeof entry.parent === 'string' ? entry.parent.trim() : '';
              var grandParent =
                typeof entry.grand_parent === 'string'
                  ? entry.grand_parent.trim()
                  : '';
              var excerpt =
                typeof entry.excerpt === 'string' ? entry.excerpt.trim() : '';

              return {
                title: title,
                url: entry.url.trim(),
                parent: parent,
                grand_parent: grandParent,
                excerpt: excerpt,
                _normTitle: normalizeText(title),
                _normParent: normalizeText(parent),
                _normGrandParent: normalizeText(grandParent),
                _normExcerpt: normalizeText(excerpt)
              };
            });

          return searchIndex;
        })
        .catch(function () {
          fetchPromise = null;
          renderStatusMessage(
            'No se pudo cargar el índice de búsqueda. Inténtalo de nuevo más tarde.'
          );
          return null;
        });

      return fetchPromise;
    }

    function closeMobileDrawerIfOpen() {
      var drawer = document.getElementById('mobile-drawer');
      var toggle = document.querySelector('[data-mobile-toggle]');
      if (drawer && !drawer.hidden) {
        drawer.hidden = true;
        if (toggle) {
          toggle.setAttribute('aria-expanded', 'false');
          toggle.setAttribute('aria-label', 'Abrir menú');
        }
      }
    }

    function openModal() {
      if (!modal.hidden) {
        input.focus();
        return;
      }

      closeMobileDrawerIfOpen();
      lastFocusedElement = document.activeElement;
      modal.hidden = false;
      document.body.style.overflow = 'hidden';

      input.focus();
      if (input.value) {
        input.select();
      }

      if (Array.isArray(searchIndex)) {
        renderResults(input.value);
      } else {
        loadSearchIndex().then(function (loaded) {
          if (loaded && !modal.hidden) {
            renderResults(input.value);
          }
        });
      }
    }

    function closeModal() {
      if (modal.hidden) {
        return;
      }

      modal.hidden = true;
      document.body.style.overflow = '';
      selectedIndex = -1;

      if (
        lastFocusedElement &&
        typeof lastFocusedElement.focus === 'function' &&
        document.contains(lastFocusedElement)
      ) {
        lastFocusedElement.focus();
      }
      lastFocusedElement = null;
    }

    openTriggers.forEach(function (trigger) {
      trigger.addEventListener('click', function () {
        openModal();
      });
    });

    closeTriggers.forEach(function (trigger) {
      trigger.addEventListener('click', function () {
        closeModal();
      });
    });

    input.addEventListener('input', function () {
      if (Array.isArray(searchIndex)) {
        renderResults(input.value);
      }
    });

    input.addEventListener('keydown', function (event) {
      if (event.key === 'ArrowDown') {
        if (currentMatches.length > 0) {
          event.preventDefault();
          selectedIndex = (selectedIndex + 1) % currentMatches.length;
          updateSelectedResult(true);
        }
      } else if (event.key === 'ArrowUp') {
        if (currentMatches.length > 0) {
          event.preventDefault();
          selectedIndex =
            (selectedIndex - 1 + currentMatches.length) % currentMatches.length;
          updateSelectedResult(true);
        }
      } else if (event.key === 'Enter') {
        if (selectedIndex >= 0 && selectedIndex < currentMatches.length) {
          var activeLink = resultsList.querySelector(
            '.search-result-item.is-selected'
          );
          if (activeLink && activeLink.getAttribute('href')) {
            event.preventDefault();
            window.location.href = activeLink.getAttribute('href');
          }
        }
      }
    });

    document.addEventListener('keydown', function (event) {
      var isSearchShortcut =
        (event.ctrlKey || event.metaKey) &&
        !event.altKey &&
        typeof event.key === 'string' &&
        event.key.toLowerCase() === 'k';

      if (isSearchShortcut) {
        event.preventDefault();
        if (modal.hidden) {
          openModal();
        } else {
          closeModal();
        }
        return;
      }

      if (event.key === 'Escape' && !modal.hidden) {
        event.preventDefault();
        closeModal();
      }
    });
  }

  /**
   * 3. One-Click Copy Code Buttons
   */
  function fallbackCopyText(text) {
    var textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.top = '-9999px';
    textarea.style.left = '-9999px';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);

    var selection = document.getSelection();
    var previousRange =
      selection && selection.rangeCount > 0 ? selection.getRangeAt(0) : null;

    textarea.focus();
    textarea.select();

    var succeeded = false;
    try {
      succeeded = document.execCommand('copy');
    } catch (err) {
      succeeded = false;
    }

    document.body.removeChild(textarea);

    if (previousRange && selection) {
      selection.removeAllRanges();
      selection.addRange(previousRange);
    }

    return succeeded;
  }

  function copyTextToClipboard(text) {
    if (
      navigator.clipboard &&
      typeof navigator.clipboard.writeText === 'function'
    ) {
      return navigator.clipboard.writeText(text).catch(function () {
        if (fallbackCopyText(text)) {
          return undefined;
        }
        throw new Error('Clipboard copy failed');
      });
    }

    return new Promise(function (resolve, reject) {
      if (fallbackCopyText(text)) {
        resolve();
      } else {
        reject(new Error('Clipboard copy failed'));
      }
    });
  }

  function initCopyCodeButtons() {
    var containers = [];

    var rougeBlocks = document.querySelectorAll('div.highlighter-rouge');
    rougeBlocks.forEach(function (block) {
      containers.push(block);
    });

    var standalonePreCodes = document.querySelectorAll('pre > code');
    standalonePreCodes.forEach(function (codeEl) {
      var pre = codeEl.parentElement;
      if (!pre || pre.closest('.highlighter-rouge')) {
        return;
      }
      if (containers.indexOf(pre) === -1) {
        containers.push(pre);
      }
    });

    if (containers.length === 0) {
      return;
    }

    containers.forEach(function (container) {
      if (container.querySelector('.copy-code-btn')) {
        return;
      }

      var codeEl =
        container.querySelector('td.rouge-code pre') ||
        container.querySelector('code');
      if (!codeEl) {
        return;
      }

      if (window.getComputedStyle(container).position === 'static') {
        container.style.position = 'relative';
      }

      var button = document.createElement('button');
      button.type = 'button';
      button.className = 'copy-code-btn';
      button.setAttribute('aria-label', 'Copiar código');
      button.textContent = 'Copiar';

      var resetTimer = null;

      button.addEventListener('click', function () {
        var codeText = codeEl.textContent || '';

        copyTextToClipboard(codeText)
          .then(function () {
            if (resetTimer !== null) {
              window.clearTimeout(resetTimer);
            }
            button.classList.add('is-copied');
            button.textContent = 'Copiado ✓';

            resetTimer = window.setTimeout(function () {
              button.classList.remove('is-copied');
              button.textContent = 'Copiar';
              resetTimer = null;
            }, 1800);
          })
          .catch(function () {
            if (resetTimer !== null) {
              window.clearTimeout(resetTimer);
            }
            button.textContent = 'Error';

            resetTimer = window.setTimeout(function () {
              button.textContent = 'Copiar';
              resetTimer = null;
            }, 1800);
          });
      });

      container.appendChild(button);
    });
  }

  /**
   * 4. Mobile Navigation Drawer
   */
  function initMobileDrawer() {
    var toggleBtn = document.querySelector('[data-mobile-toggle]');
    var drawer = document.getElementById('mobile-drawer');

    if (!toggleBtn || !drawer) {
      return;
    }

    function setDrawerOpen(isOpen) {
      drawer.hidden = !isOpen;
      toggleBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      toggleBtn.setAttribute('aria-label', isOpen ? 'Cerrar menú' : 'Abrir menú');
    }

    toggleBtn.addEventListener('click', function () {
      setDrawerOpen(drawer.hidden);
    });

    drawer.addEventListener('click', function (event) {
      var link = event.target.closest ? event.target.closest('a') : null;
      if (link) {
        setDrawerOpen(false);
      }
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && !drawer.hidden) {
        var searchModal = document.getElementById('search-modal');
        if (searchModal && !searchModal.hidden) {
          return;
        }
        setDrawerOpen(false);
        toggleBtn.focus();
      }
    });

    window.addEventListener('resize', function () {
      if (!drawer.hidden && window.innerWidth >= 820) {
        setDrawerOpen(false);
      }
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    initSemesterSwitcher();
    initSearchModal();
    initCopyCodeButtons();
    initMobileDrawer();
  });
})();
