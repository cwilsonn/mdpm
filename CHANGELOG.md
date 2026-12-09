# Changelog

## [0.24.0](https://github.com/cwilsonn/mdpm/compare/mdpm-v0.23.0...mdpm-v0.24.0) (2026-12-09)


### ⚠ BREAKING CHANGES

* **core:** `--parent` on `mdpm doc create|edit` and `parent` on the upsert_doc tool are gone; API callers sending `parent` or `order` on a doc update get a 400; export format is v6. Run `mdpm migrate --apply` after updating.
* **core:** API and MCP callers that send `assignees` or `defaultAssignee` get a 400; `--assignee`/`--assignees`/ `--default-assignee` are gone; export format is v5. Run `mdpm migrate --apply` after updating.

### Features

* **core:** cap new slugs at 40 characters on a word boundary ([b42c314](https://github.com/cwilsonn/mdpm/commit/b42c3142a077722ba0a337024e5728c3a1e9fab5))
* **core:** make docs flat (drop parent, isFolder and doc order) ([7681936](https://github.com/cwilsonn/mdpm/commit/7681936424876aca0e1d6d477b3b39ed6e4c2b91))
* **core:** remove assignees and the authors collection ([1386765](https://github.com/cwilsonn/mdpm/commit/13867658d21e56f7ab4fa440b47bb8245890a1dd))
* **ui:** extend the @cwdev/pkg-nuxt-app-ui layer ([ce5e85c](https://github.com/cwilsonn/mdpm/commit/ce5e85c8f431ab95b19201087058807717aac16f))
* **ui:** use the package's dashboard layout ([68c2383](https://github.com/cwilsonn/mdpm/commit/68c2383e1c8208185b285bdbda324b8b940552c0))


### Bug Fixes

* **ui:** fix accessibility issues found by an axe-core audit ([7a25602](https://github.com/cwilsonn/mdpm/commit/7a25602237efc4ab929444d79ca7697ad5a065d3))
* **ui:** let AppSaveStatus take a null savedAgo before the first save ([13502a4](https://github.com/cwilsonn/mdpm/commit/13502a477e3dbf25698634ddcee8ca9db3430822))
* **ui:** pick the color-mode icon in CSS so SSR and client match ([b64af28](https://github.com/cwilsonn/mdpm/commit/b64af282e0052dbf37b1d6777c22294ea24770f7))


### Refactoring

* **core:** omit empty list fields and skip unchanged reorders ([914fe52](https://github.com/cwilsonn/mdpm/commit/914fe525ef20f2aa826ebf734a49a67913d3f6ed))
* **server:** remove the unused POST /api/tasks/batch route ([1ab7149](https://github.com/cwilsonn/mdpm/commit/1ab7149f59834e86d19ae624026d2c7c05f90c90))
* **ui:** register the search groups in the package's command palette ([8c5db87](https://github.com/cwilsonn/mdpm/commit/8c5db871164e160286e01102ec4efe11ce06005e))
* **ui:** render markdown with @nuxtjs/mdc, drop @nuxt/content and better-sqlite3 ([a2818a8](https://github.com/cwilsonn/mdpm/commit/a2818a87acd5bfdfc21d475bc6723c762ce2b009))
* **ui:** use the package's AppDialogConfirm ([f1f6a5e](https://github.com/cwilsonn/mdpm/commit/f1f6a5eb270ab6f526368fae61bd9e4e22ccc4b0))
* **ui:** use the package's AppPageBase ([650df58](https://github.com/cwilsonn/mdpm/commit/650df58ad0cf4806c1acf5928d5e6ad3150e20b6))
* **ui:** use the package's sidebar ([c8b1458](https://github.com/cwilsonn/mdpm/commit/c8b145803913a7dfc11e137ed236d418054c6c66))

## [0.23.0](https://github.com/cwilsonn/mdpm/compare/mdpm-v0.22.0...mdpm-v0.23.0) (2026-11-15)


### Features

* **cli:** add mdpm task stale to cross-check cited commits against git ([8d154e1](https://github.com/cwilsonn/mdpm/commit/8d154e1cd3ee1b8f950c58486f54767137525294))

## [0.22.0](https://github.com/cwilsonn/mdpm/compare/mdpm-v0.21.0...mdpm-v0.22.0) (2026-11-15)


### ⚠ BREAKING CHANGES

* **core:** task notes are stored in tasks/notes/<slug>.md. get_task and `task show --json` return `notes` as a separate field next to the spec in `body`, and JSON export is formatVersion 4. Older mdpm versions don't see notes written by this one; run `mdpm migrate --apply` on each content directory once every machine runs this version.

### Features

* **core:** store task notes in tasks/notes/&lt;slug&gt;.md, apart from the spec ([e1f7657](https://github.com/cwilsonn/mdpm/commit/e1f76574a8c93f6f88fa7ec0416a42f976b6c760))
* **ui:** show task history with an add-note box on the task page ([9be13ac](https://github.com/cwilsonn/mdpm/commit/9be13acd171f3cdc0c64177b27de58d16f927718))


### Bug Fixes

* **cli:** honor --no-backup in mdpm migrate ([d37b26d](https://github.com/cwilsonn/mdpm/commit/d37b26d2acdce644f3accea0776b260899e57cd6))


### Performance

* **core:** skip notes files when listing tasks ([04735f1](https://github.com/cwilsonn/mdpm/commit/04735f1ab3076f218b7b173e969fbe7c1dd5f688))


### Refactoring

* **mcp:** derive status and priority enums from lib/core ([6ac8bba](https://github.com/cwilsonn/mdpm/commit/6ac8bbad24d6250a0b5713382ddbbc83b48261ac))
* **ui:** add useToggleSet and projectSlugFromPath, drop useTaskMeta ([2a9867b](https://github.com/cwilsonn/mdpm/commit/2a9867b522359398973c6b52cbd748c925fd106f))
* **ui:** extract AppSaveStatus and apiErrorMessage ([475d1ae](https://github.com/cwilsonn/mdpm/commit/475d1ae3816c8035939bcbc0f61e11617764af29))
* **ui:** share task, project, doc and filter types across pages ([5c65865](https://github.com/cwilsonn/mdpm/commit/5c658654a06eb6ba572a9403ad33cdfb3a9370fd))

## [0.21.0](https://github.com/cwilsonn/mdpm/compare/mdpm-v0.20.0...mdpm-v0.21.0) (2026-11-15)


### Features

* **ui:** push content changes to open pages over SSE ([8f525a0](https://github.com/cwilsonn/mdpm/commit/8f525a09abcaef18583ce0c3e5e1cd19754200fc))

## [0.20.0](https://github.com/cwilsonn/mdpm/compare/mdpm-v0.19.0...mdpm-v0.20.0) (2026-11-15)


### Features

* **ui:** refuse stale doc edits too (DocEditor and mdpm doc edit) ([50eb219](https://github.com/cwilsonn/mdpm/commit/50eb2196b7a0cd66fb90a14f21c123cd12d0ace8))
* **ui:** refuse stale task edits with 409 instead of overwriting newer notes ([05e84de](https://github.com/cwilsonn/mdpm/commit/05e84de75dab0087b9107ed6fde8eb76e7eba742))

## [0.19.0](https://github.com/cwilsonn/mdpm/compare/mdpm-v0.18.0...mdpm-v0.19.0) (2026-11-14)


### ⚠ BREAKING CHANGES

* **cli:** exit code 3 is gone (`mdpm status` exits 1 when the server is down); --async no longer queues the write, it runs inline; MCP write tools no longer return { queued: true }.

### Bug Fixes

* **ui:** pre-bundle mdc parser deps so task bodies render after navigation ([b6b2ea9](https://github.com/cwilsonn/mdpm/commit/b6b2ea98e21633681cc51889ac80e80d9f01f568))


### Refactoring

* **cli:** drop server lifecycle coupling now that writes go to files ([7bafe0f](https://github.com/cwilsonn/mdpm/commit/7bafe0f7fc9da4a2ddb4b6dd0260314627cea851))

## [0.18.0](https://github.com/cwilsonn/mdpm/compare/mdpm-v0.17.1...mdpm-v0.18.0) (2026-11-14)


### Features

* **core:** write content files directly from lib/core, no server needed ([7475370](https://github.com/cwilsonn/mdpm/commit/7475370063e903d3e49ecc7e3049a489e1c2455c))

## [0.17.1](https://github.com/cwilsonn/mdpm/compare/mdpm-v0.17.0...mdpm-v0.17.1) (2026-11-14)


### Performance

* **ui:** stop loading every task and doc on every page ([541316d](https://github.com/cwilsonn/mdpm/commit/541316d56caf88b91b8aa904e73be594c55f4694))

## [0.17.0](https://github.com/cwilsonn/mdpm/compare/mdpm-v0.16.0...mdpm-v0.17.0) (2026-11-14)


### ⚠ BREAKING CHANGES

* **mcp:** the MCP tools ping, create_project, update_project, archive_*/unarchive_*/delete_*, append_task_note, search_tasks and search_docs are removed (use the parameters above or the CLI). The /sync, /start-mdpm and /stop-mdpm skills are removed: run `mdpm skills install` to drop their links. pickup returns less by default and suggestedFocus entries are {slug, status}.

### Refactoring

* **mcp:** trim MCP to 12 tools and skills to pickup and handoff ([8820d34](https://github.com/cwilsonn/mdpm/commit/8820d34003026dbe7b8658f633aee63137addf0c))

## [0.16.0](https://github.com/cwilsonn/mdpm/compare/mdpm-v0.15.0...mdpm-v0.16.0) (2026-11-14)


### ⚠ BREAKING CHANGES

* **core:** link fields and the legacy githubRepo, githubIssues and githubPRs fields are no longer read or accepted (the API answers 400). Run `mdpm migrate --apply` once per content directory. Removed: `mdpm links`, `mdpm providers`, `task|project|doc link`, `--link`, `--linked`, `--github-*`, `project --github-repo` (use `--repo`), and the MCP tools add_link, remove_link and resolve_link (create_project and update_project take `repo`).

### Refactoring

* **core:** drop providers and link fields; links live in the body ([62d4337](https://github.com/cwilsonn/mdpm/commit/62d4337f4c30366e49464c81cf9b54e105da3400))

## [0.15.0](https://github.com/cwilsonn/mdpm/compare/mdpm-v0.14.1...mdpm-v0.15.0) (2026-11-14)


### ⚠ BREAKING CHANGES

* **cli:** `mdpm tui`, `mdpm watch`, `mdpm import` and `mdpm completions` no longer exist (they exit 2 as unknown commands). Remove any installed completion script (for example "${fpath[1]}/_mdpm"), which now calls a hook that is gone.

### Refactoring

* **cli:** delete the tui, watch, import and completions commands ([aa2ddcb](https://github.com/cwilsonn/mdpm/commit/aa2ddcb1cff815935e669582767181afb59b4f4f))

## [0.14.1](https://github.com/cwilsonn/mdpm/compare/mdpm-v0.14.0...mdpm-v0.14.1) (2026-11-14)


### Bug Fixes

* **server:** gate demo mode on MDPM_DEMO instead of NODE_ENV ([a942b6e](https://github.com/cwilsonn/mdpm/commit/a942b6ef2f9b6b304761807f7226dcb96c67034a))
* **server:** refuse foreign hosts, cross-site writes, path traversal and unknown fields ([e89292b](https://github.com/cwilsonn/mdpm/commit/e89292b84cc705ccccc19ecfbeceb5eb4d41955a))

## [0.14.0](https://github.com/cwilsonn/mdpm/compare/mdpm-v0.13.0...mdpm-v0.14.0) (2026-11-12)


### ⚠ BREAKING CHANGES

* **cli:** MCP list tools no longer return a bare JSON array, and CLI list/search --json defaults to 20 rows with summary fields (use --limit 0 --fields '*' for the old shape, minus bodies).

### Features

* **cli:** add notes compact to roll old session notes into a digest ([471f466](https://github.com/cwilsonn/mdpm/commit/471f46653507d9732fec4ccfc394f3b10432be94))
* **cli:** fire-and-forget writes with --async and async: true ([970260b](https://github.com/cwilsonn/mdpm/commit/970260bc1a7caebd174c718e65b8026cf69268b1))
* **cli:** page, summarize and cap task and doc reads ([f1bc391](https://github.com/cwilsonn/mdpm/commit/f1bc39196a6082270a0fbd2909b86885213a681b))
* **core:** cap pickup and add blockers and a delta since last handoff ([b590e79](https://github.com/cwilsonn/mdpm/commit/b590e792f6f4898ce035e88b5b1d42af2495f9f8))
* **core:** log response sizes and add mdpm usage ([59a5c27](https://github.com/cwilsonn/mdpm/commit/59a5c27b910213ac567888dbe2333b7918fa6996))
* **skills:** pin models by the judgment each skill needs ([602cdef](https://github.com/cwilsonn/mdpm/commit/602cdef19f9fd688d832be4bc9b20c29ee715528))
* **skills:** write task notes once, at completion, in one batch ([956ae10](https://github.com/cwilsonn/mdpm/commit/956ae102222f77d872149ecc1df9f425f45a1ceb))
* **task:** batch writes, task start, and notes in the same write ([275cb0f](https://github.com/cwilsonn/mdpm/commit/275cb0ffe277e8a81a20bfd361684fb3ad6770b1))

## [0.13.0](https://github.com/cwilsonn/mdpm/compare/mdpm-v0.12.0...mdpm-v0.13.0) (2026-10-02)


### Features

* **core:** record any git remote as a repo link and export/import links (format 2) ([a0c7e8c](https://github.com/cwilsonn/mdpm/commit/a0c7e8c544ab8c5f4d58d4b5558214fc0e0f40ac))

## [0.12.0](https://github.com/cwilsonn/mdpm/compare/mdpm-v0.11.0...mdpm-v0.12.0) (2026-10-02)


### Features

* **mcp:** add link tools and share link operations with the CLI ([d48ef4c](https://github.com/cwilsonn/mdpm/commit/d48ef4c5830477a2c31d8a90174a4882910ca3f2))

## [0.11.0](https://github.com/cwilsonn/mdpm/compare/mdpm-v0.10.0...mdpm-v0.11.0) (2026-10-02)


### Features

* **cli:** add link commands, --link and --linked, links and providers commands ([ed222a5](https://github.com/cwilsonn/mdpm/commit/ed222a564f34d35174fab729dc2a30215ed92140))

## [0.10.0](https://github.com/cwilsonn/mdpm/compare/mdpm-v0.9.0...mdpm-v0.10.0) (2026-10-02)


### Features

* **api:** accept links on writes and map legacy GitHub arguments with notices ([74c016f](https://github.com/cwilsonn/mdpm/commit/74c016fcf2eebeadfa5da593d00fbdfa447fdd12))

## [0.9.0](https://github.com/cwilsonn/mdpm/compare/mdpm-v0.8.0...mdpm-v0.9.0) (2026-10-02)


### Features

* **core:** add links content model and mdpm migrate for legacy GitHub fields ([593d796](https://github.com/cwilsonn/mdpm/commit/593d796b4e711ee6036cbcd6c1b43b20680949ec))

## [0.8.0](https://github.com/cwilsonn/mdpm/compare/mdpm-v0.7.0...mdpm-v0.8.0) (2026-10-02)


### Features

* **cli:** add mdpm tui, an interactive kanban board for the terminal ([0d32c21](https://github.com/cwilsonn/mdpm/commit/0d32c21bece90b7a42cb5b26fe59f91d9cd91f7d))


### Bug Fixes

* **cli:** fit the tui layout and key hints to the terminal size ([8bef654](https://github.com/cwilsonn/mdpm/commit/8bef654a47be8d5f3333a6187cfa0b0fc36dbc8b))

## [0.7.0](https://github.com/cwilsonn/mdpm/compare/mdpm-v0.6.0...mdpm-v0.7.0) (2026-10-01)


### Features

* **cli:** add mdpm watch to follow content changes live ([c9cc7c0](https://github.com/cwilsonn/mdpm/commit/c9cc7c00de60d1da89b8c8c8ec898009dcffc6e8))

## [0.6.0](https://github.com/cwilsonn/mdpm/compare/mdpm-v0.5.0...mdpm-v0.6.0) (2026-10-01)


### Features

* **cli:** add --where bulk selection to task set, done, archive, unarchive, and delete ([ad03b95](https://github.com/cwilsonn/mdpm/commit/ad03b95a903084c2d702b09aed4ce9534894ec6e))
* **cli:** add doc create, edit, archive, unarchive, and delete commands ([b6dcacb](https://github.com/cwilsonn/mdpm/commit/b6dcacbb9f4637f1b22188b0d176b7e9f492dd62))
* **cli:** add export and import for JSON, CSV, and markdown ([c10784a](https://github.com/cwilsonn/mdpm/commit/c10784a77f77019813dd835bc019cb9ab3f6bbd5))
* **cli:** add mdpm log and author-stamped task notes ([c023a95](https://github.com/cwilsonn/mdpm/commit/c023a955c09e712a193d75f27dbc258460ddf4b2))
* **cli:** add shell completions for zsh, bash, and fish ([959bef6](https://github.com/cwilsonn/mdpm/commit/959bef6f6c5a12d5b0249c818bcc44d40be8b26d))
* **cli:** add task ready and graph for dependency views ([efd7264](https://github.com/cwilsonn/mdpm/commit/efd7264a694df9d73d727914c4abb44fd2cc92cd))
* **mcp:** add project update/archive/delete and task/doc archive tools ([0b08df8](https://github.com/cwilsonn/mdpm/commit/0b08df8ed891c71dc9b84a54c1a64a468182bef5))

## [0.5.0](https://github.com/cwilsonn/mdpm/compare/mdpm-v0.4.0...mdpm-v0.5.0) (2026-10-01)


### Features

* **cli:** bind the dev server to the base URL's host so localhost works without admin rights ([2eb666d](https://github.com/cwilsonn/mdpm/commit/2eb666d107babaaedcb845aa12fa4eb039bc2a2d))


### Bug Fixes

* **mcp:** report the package version instead of a hardcoded 1.0.0 ([9db4d80](https://github.com/cwilsonn/mdpm/commit/9db4d8011e8040d78950f3a7a3e53273f9bfa59f))

## [0.4.0](https://github.com/cwilsonn/mdpm/compare/mdpm-v0.3.1...mdpm-v0.4.0) (2026-10-01)


### Features

* **cli:** add mdpm init to register a repo with mdpm ([849bd0e](https://github.com/cwilsonn/mdpm/commit/849bd0ed5de6a0af441a1cca49711b6e444e4c1a))
* **cli:** add skills install, uninstall, and status commands ([bc4fc9e](https://github.com/cwilsonn/mdpm/commit/bc4fc9e36db34c8aeed400f66a5f5375f6e5c4df))
* **cli:** add warn-only audit-trail hooks for Claude Code ([99e8119](https://github.com/cwilsonn/mdpm/commit/99e8119d7743d7afea2ab29a1d25cb32ade3ce68))


### Bug Fixes

* **core:** infer projects from non-GitHub git remotes ([969ad85](https://github.com/cwilsonn/mdpm/commit/969ad85a77bbae0e44bdf3f8da5d5a8eeaf1beb4))

## [0.3.1](https://github.com/cwilsonn/mdpm/compare/mdpm-v0.3.0...mdpm-v0.3.1) (2026-10-01)


### Bug Fixes

* **core:** share one content root between the web app and the CLI ([4777c5f](https://github.com/cwilsonn/mdpm/commit/4777c5f6a424558502be93640c202149677fa621))

## [0.3.0](https://github.com/cwilsonn/mdpm/compare/mdpm-v0.2.1...mdpm-v0.3.0) (2026-09-30)


### Features

* **cli:** add --auto-start for write commands ([fababae](https://github.com/cwilsonn/mdpm/commit/fababaeb732a85d623a25dc703ad36bf49e43c70))
* **cli:** add pickup command ([1618111](https://github.com/cwilsonn/mdpm/commit/16181117b93be610b36d339c052e0a8d4a7f4e77))
* **cli:** add project and doc commands ([0432f06](https://github.com/cwilsonn/mdpm/commit/0432f063d0086adc9235a40c4bcd0075de6c7bcc))
* **cli:** add start/stop/restart/status lifecycle commands ([1a25ea4](https://github.com/cwilsonn/mdpm/commit/1a25ea4fe09e20ab8af270231ae3778bff84e8c3))
* **cli:** add task list/show/add/set/done/note/archive/delete commands ([9a6e080](https://github.com/cwilsonn/mdpm/commit/9a6e080e834526060bea3dba9a33d43cea4528f4))
* **cli:** resolve config from flags, env, and ~/.config/mdpm ([5ef344d](https://github.com/cwilsonn/mdpm/commit/5ef344d4360c690c387adb4814ec3117bebfa8e3))


### Bug Fixes

* **core:** normalize unquoted YAML dates from hand-edited files ([f2dc530](https://github.com/cwilsonn/mdpm/commit/f2dc530d93be8082798b2169dd7a18dc58a8a7e3))


### Refactoring

* **skills:** run /pickup through mdpm pickup ([de78961](https://github.com/cwilsonn/mdpm/commit/de78961f9a26bae6d6a8ab514649a972e8261467))
* **skills:** run start/stop/sync/handoff through the mdpm CLI ([79747fd](https://github.com/cwilsonn/mdpm/commit/79747fd8aeaebd0ff2868d6e4d392a0f36bf211c))

## [0.2.1](https://github.com/cwilsonn/mdpm/compare/mdpm-v0.2.0...mdpm-v0.2.1) (2026-09-30)


### Bug Fixes

* **skills:** stop-mdpm kills every PID on the port ([02bbf17](https://github.com/cwilsonn/mdpm/commit/02bbf17becab4c453f34caeccfbc54637a3bba68))

## [0.2.0](https://github.com/cwilsonn/mdpm/compare/mdpm-v0.1.0...mdpm-v0.2.0) (2026-09-30)


### Features

* **cli:** add CLI skeleton with ping command ([7fd8d90](https://github.com/cwilsonn/mdpm/commit/7fd8d90ad73aae0657cb24d6a004d20d2678115c))
