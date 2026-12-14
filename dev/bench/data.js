window.BENCHMARK_DATA = {
  "lastUpdate": 1797263180944,
  "repoUrl": "https://github.com/zoosky/yqr",
  "entries": {
    "Benchmark": [
      {
        "commit": {
          "author": {
            "email": "127824+zoosky@users.noreply.github.com",
            "name": "Zoo Sky",
            "username": "zoosky"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "40b255beca1606dd3f17ee98a6323638ee360dfb",
          "message": "feat(fidelity): add rust-yaml fork RoundTripDocument backend A (f003) (#9)\n\nAdd backend A of the fidelity engine seam over our rust-yaml fork's\nsource-preserving RoundTripDocument, exactly parallel to the noyalib\nbackend (f002):\n\n- src/fidelity/rustyaml.rs: RustYamlEngine adapter (parse_all multi-doc,\n  byte-offset rebasing, value lowering, resolve Found/Synthetic/Absent)\n- BackendId::RustYamlRoundTrip, open() dispatch, CLI --engine rust-yaml\n  (feature-gated behind backend-rust-yaml; default build untouched)\n- Cargo: rust-yaml-rt optional git dependency (fork feat/roundtrip-document)\n- tests/fidelity.rs comparison backend + tests/fidelity_engine_rustyaml.rs\n\nThe fork keeps full typed mapping keys, so backend A is strictly better than\nnoyalib on several axes: no key-collision guard, special-character keys\naddressable, last-wins duplicates emit real bytes. IDENTICAL across every\nb001 corpus dimension.\n\nAdversarial review hardening:\n- verified_found now prefers the line-start-extended slice for block\n  collections; the fork's lenient loader accepted first-line-dedented slices\n  that stricter parsers (PyYAML/Psych/go-yaml) reject\n- b003: fork parse_all errors on a trailing '...' after a block collection;\n  documented + pinned as a known limitation, tracked for an upstream fork fix",
          "timestamp": "2026-07-04T13:08:51+02:00",
          "tree_id": "73d1a0e1d89e9020036a83bdd70f90c6175e17ff",
          "url": "https://github.com/zoosky/yqr/commit/40b255beca1606dd3f17ee98a6323638ee360dfb"
        },
        "date": 1783280906671,
        "tool": "cargo",
        "benches": [
          {
            "name": "parse/nested_path",
            "value": 432,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "eval_str/field_access",
            "value": 9064,
            "range": "± 80",
            "unit": "ns/iter"
          },
          {
            "name": "eval_str/iterate_100",
            "value": 900328,
            "range": "± 9597",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "127824+zoosky@users.noreply.github.com",
            "name": "Zoo Sky",
            "username": "zoosky"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "e5675d51a4bd5eb396224759763ff6780472cb85",
          "message": "fix(fidelity): bump noyalib to 0.0.13, consume dup-key last-wins fix (b002 2.1) (#10)\n\nnoyalib 0.0.13 resolves b002 deficiency 2.1: span_at now resolves duplicate\nmapping keys last-wins, matching the typed view. Our submission (noyalib#143,\nclosed) was folded into the 0.0.13 release via PR #145 with author credit.\n\n- Cargo: noyalib 0.0.12 -> 0.0.13 (Cargo.lock updated)\n- noyalib backend: a duplicate-key projection now emits the last occurrence's\n  real bytes instead of degrading to Synthetic; the re-parse guard is retained\n  for the residual cases (implicit-null indicators, keep-chomped block scalars,\n  aliases) and now verifies the correct slice\n- tests: duplicate_keys_resolve_to_last_occurrence /\n  duplicate_collection_keys_resolve_to_last_occurrence pin the new behavior\n- specs/docs: b002 2.1 marked Resolved; b000 tracker, f002, README reconciled\n\nAll quality gates green (fmt, clippy -D warnings default + all-features, tests\nall profiles, doc, bench compile).",
          "timestamp": "2026-07-05T21:44:14+02:00",
          "tree_id": "9a196bf3065558c5f32ee2e2f459ed36e3c74936",
          "url": "https://github.com/zoosky/yqr/commit/e5675d51a4bd5eb396224759763ff6780472cb85"
        },
        "date": 1783281039164,
        "tool": "cargo",
        "benches": [
          {
            "name": "parse/nested_path",
            "value": 449,
            "range": "± 25",
            "unit": "ns/iter"
          },
          {
            "name": "eval_str/field_access",
            "value": 8959,
            "range": "± 71",
            "unit": "ns/iter"
          },
          {
            "name": "eval_str/iterate_100",
            "value": 896921,
            "range": "± 4560",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "127824+zoosky@users.noreply.github.com",
            "name": "Zoo Sky",
            "username": "zoosky"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "900c60b2d1951f88095783bf8f6e8f0d64e6b1cc",
          "message": "chore(ci): bump checkout/cache to v5 (Node 24) + add benchmark dashboard link (#11)\n\n* chore(ci): bump checkout/cache to v5 (Node 24), add benchmark dashboard link\n\n- actions/checkout@v4 -> @v5 and actions/cache@v4 -> @v5 in ci.yml and\n  benchmark.yml. The v4 line targets the deprecated Node 20; v5 is the Node 24\n  migration, clearing the \"forced to run on Node.js 24\" CI warning. Both jobs\n  run on ubuntu-latest (Node 24 present), so the bump is a no-op behaviorally.\n- README: add a Benchmarks badge/button and a Benchmarks section linking to the\n  live criterion dashboard published to gh-pages via GitHub Pages\n  (https://zoosky.github.io/yqr/dev/bench/).\n\n* fix(tests): tolerate BrokenPipe when a CLI test child exits before reading stdin\n\ntests/cli.rs `run()` wrote to the child's stdin with `.expect(\"write stdin\")`,\nwhich panics with a BrokenPipe when the binary rejects its arguments and exits\nbefore reading stdin (e.g. an unknown `--engine`). That raced the child's exit\nand made `unknown_engine_is_an_io_error` flaky in CI (one event's run passed\nwhile the other failed on identical code). Ignore BrokenPipe on the stdin write\nand drop the handle to send EOF; the child's exit status and output are what the\nassertions inspect. Stress-run 30x locally with no failures.",
          "timestamp": "2026-07-05T22:14:57+02:00",
          "tree_id": "0507efecac3730b7f7b7c797f6e62a94f2cb3f83",
          "url": "https://github.com/zoosky/yqr/commit/900c60b2d1951f88095783bf8f6e8f0d64e6b1cc"
        },
        "date": 1783282576784,
        "tool": "cargo",
        "benches": [
          {
            "name": "parse/nested_path",
            "value": 437,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "eval_str/field_access",
            "value": 8813,
            "range": "± 41",
            "unit": "ns/iter"
          },
          {
            "name": "eval_str/iterate_100",
            "value": 925565,
            "range": "± 10669",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "127824+zoosky@users.noreply.github.com",
            "name": "Zoo Sky",
            "username": "zoosky"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "7a9221280a2c28a346b435677650beb6f83e4fdb",
          "message": "feat(f004): ship both fidelity engines by default, runtime-switchable, from the zoosky forks (#14)",
          "timestamp": "2026-07-08T11:45:37+02:00",
          "tree_id": "6505029afc5156e005f0e28265dded712c0e2da6",
          "url": "https://github.com/zoosky/yqr/commit/7a9221280a2c28a346b435677650beb6f83e4fdb"
        },
        "date": 1783504034964,
        "tool": "cargo",
        "benches": [
          {
            "name": "parse/nested_path",
            "value": 441,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "eval_str/field_access",
            "value": 8721,
            "range": "± 38",
            "unit": "ns/iter"
          },
          {
            "name": "eval_str/iterate_100",
            "value": 829114,
            "range": "± 28495",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "127824+zoosky@users.noreply.github.com",
            "name": "Zoo Sky",
            "username": "zoosky"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "fd92d2da47c2ce903fccfa5961b13dcf13ee04c3",
          "message": "test(m003): add shared real-world corpus for validation and benchmarks (#16)",
          "timestamp": "2026-07-08T18:19:24+02:00",
          "tree_id": "71b1fa18abba4d4d115cf25bffe72d008a757297",
          "url": "https://github.com/zoosky/yqr/commit/fd92d2da47c2ce903fccfa5961b13dcf13ee04c3"
        },
        "date": 1783527644213,
        "tool": "cargo",
        "benches": [
          {
            "name": "parse/nested_path",
            "value": 446,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "eval_str/field_access",
            "value": 8270,
            "range": "± 45",
            "unit": "ns/iter"
          },
          {
            "name": "eval_str/iterate_100",
            "value": 797036,
            "range": "± 18957",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "127824+zoosky@users.noreply.github.com",
            "name": "Zoo Sky",
            "username": "zoosky"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "c9e432fced77dcec47d7d44f21241e7d80d9f86e",
          "message": "chore: release v0.2.0 (#17)\n\nBump version to 0.2.0 and document the changes since 0.1.1: the runtime\n--engine flag with the noyalib and rust-yaml fidelity backends (default-on\nand switchable in one binary), the fidelity round-trip harness, the shared\nreal-world corpus, and the Kubernetes usage guide.\n\nCo-authored-by: Claude <noreply@anthropic.com>",
          "timestamp": "2026-07-08T18:42:10+02:00",
          "tree_id": "ebd5e7316a3f178b161b8aa32037f428323ed3e4",
          "url": "https://github.com/zoosky/yqr/commit/c9e432fced77dcec47d7d44f21241e7d80d9f86e"
        },
        "date": 1783529004703,
        "tool": "cargo",
        "benches": [
          {
            "name": "parse/nested_path",
            "value": 340,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "eval_str/field_access",
            "value": 6941,
            "range": "± 30",
            "unit": "ns/iter"
          },
          {
            "name": "eval_str/iterate_100",
            "value": 701618,
            "range": "± 15429",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "127824+zoosky@users.noreply.github.com",
            "name": "Zoo Sky",
            "username": "zoosky"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "300ca39f618ba97b7f49f5162634799efe78f6b8",
          "message": "Experiment/noyalib only (#20)\n\n* chore(deps): pin noyalib to crates.io 0.0.14 release (drop git-dep)\n\nnoyalib's b002 fidelity fixes (deficiencies 2.2-2.7: five CST span_at\nfixes, the loader KeyCollision parity, and the scanner lone-CR fix)\nshipped upstream in the 0.0.14 release (noyalib#160). Re-pin from the\n`zoosky/noyalib` `feat/fidelity-span-fixes` git branch to the published\ncrates.io release:\n\n    noyalib = { version = \"0.0.14\", optional = true }\n\nThis resolves m004 unblock condition #1 (a crates.io-published noyalib\ncarrying the fixes); `rust-yaml-rt` is now the only git-dep still\nblocking the yqr crates.io publish.\n\nVerification (default features carry both fidelity backends):\n- fidelity harness `noyalib_cst_round_trip_is_faithful` passes -> the\n  0.0.14 CST backend still round-trips byte-for-byte (a001/r002).\n- fmt, clippy (--all-features and --no-default-features), full test\n  suite, and `cargo bench --no-run` all green.\n\nSpecs synced: m004 (condition 1 done, table + acceptance), b002 (now\nresolved via the released 0.0.14, not the fork branch), b000 tracker,\nand f004 (engine-sourcing note + acceptance annotation).\n\n* release 0.2.1",
          "timestamp": "2026-07-10T17:04:43+02:00",
          "tree_id": "f694273a173334650221e38743a125181e79e9ee",
          "url": "https://github.com/zoosky/yqr/commit/300ca39f618ba97b7f49f5162634799efe78f6b8"
        },
        "date": 1783695981583,
        "tool": "cargo",
        "benches": [
          {
            "name": "parse/nested_path",
            "value": 444,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "eval_str/field_access",
            "value": 5075,
            "range": "± 58",
            "unit": "ns/iter"
          },
          {
            "name": "eval_str/iterate_100",
            "value": 253313,
            "range": "± 1365",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "127824+zoosky@users.noreply.github.com",
            "name": "Zoo Sky",
            "username": "zoosky"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "b4d21e202569e5041e994dc5a22750d649941718",
          "message": "feat: decouple byte preservation from backend with --preserve (#21)\n\n* feat(f005): decouple byte preservation from backend with --preserve\n\n--engine conflated two orthogonal concerns: which YAML backend parses the\ninput, and whether untouched nodes are emitted as their original source\nbytes. Because noyalib is both the default parser and the only fidelity\nbackend, --engine noyalib was in practice just a verbose \"preserve\nformatting\" switch.\n\nSplit them into two flags:\n\n  --preserve / -p   turn on byte/comment-preserving reads (fidelity mode)\n  --engine <name>   select the backend parser for --preserve (default noyalib)\n\n--preserve alone uses the default backend (the common case); --engine names\nthe backend and defaults to noyalib. Unknown engine names are still\ndiagnosed before any input is read.\n\nClean break (pre-1.0): --engine noyalib no longer implies preservation. All\nfirst-party callers move to --preserve.\n\nAlso adds a runnable demo showcase under docs/content/demo/ (script plus the\ndeploy.yaml/config.yaml inputs it reads in place), and refreshes the README\nbyte-preserving section, which still referenced the removed rust-yaml engine.\n\n* fix(f005): address code-review findings on --preserve decoupling\n\nResolves five verified review findings:\n\n1. docs/content/home.html demonstrated byte-exact fidelity via `--engine\n   noyalib`, which f005 broke — those commands now re-serialize (0640 -> 640,\n   comments dropped). Switch the landing-page examples to `--preserve`, reframe\n   `--engine` as backend selection, fix the stale `available:` engine list, and\n   link the runnable demo (rule 15).\n2. Demo \"Proof\" line printed a command without the input file, so a copy-paste\n   hangs on stdin — show `config.yaml` in the displayed command.\n3. Demo raw-output section queried `.metadata.name` (`web`), which renders\n   unquoted by default, so `-r` showed no difference — query\n   `.spec.containers[0].image` (`\"nginx:1.27\"` vs `nginx:1.27`).\n4. `--engine` help claimed \"no effect\" without `--preserve` while an unknown\n   name still errors — reword so it states the backend choice does not affect\n   output but an unknown name is rejected.\n5. Demo explicit-backend line asserted byte-exactness from exit status alone —\n   make it actually `diff` against the source.\n\nAlso records the landing page in the f005 acceptance criteria.",
          "timestamp": "2026-07-10T20:36:02+02:00",
          "tree_id": "6d1e74668e4357877f7063f17dd31c1a3c7fc0c4",
          "url": "https://github.com/zoosky/yqr/commit/b4d21e202569e5041e994dc5a22750d649941718"
        },
        "date": 1783708637914,
        "tool": "cargo",
        "benches": [
          {
            "name": "parse/nested_path",
            "value": 423,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "eval_str/field_access",
            "value": 5026,
            "range": "± 24",
            "unit": "ns/iter"
          },
          {
            "name": "eval_str/iterate_100",
            "value": 247071,
            "range": "± 3553",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "127824+zoosky@users.noreply.github.com",
            "name": "Zoo Sky",
            "username": "zoosky"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "5f5362226482b99382773c986346bf7e5cd2e271",
          "message": "chore: release v0.3.0 (#25)\n\nByte/comment preservation moves to its own --preserve/-p flag, decoupled from\n--engine (which now only selects the backend parser). Breaking: --engine\nnoyalib no longer implies preservation.\n\n- CHANGELOG: [Unreleased] -> [0.3.0] - 2026-07-10 (adds the demo showcase)\n- Cargo.toml/Cargo.lock: 0.2.1 -> 0.3.0",
          "timestamp": "2026-07-10T21:04:56+02:00",
          "tree_id": "b1b2e8dd7a68cfcd14c9d1904af8c27cbd686cea",
          "url": "https://github.com/zoosky/yqr/commit/5f5362226482b99382773c986346bf7e5cd2e271"
        },
        "date": 1783710369432,
        "tool": "cargo",
        "benches": [
          {
            "name": "parse/nested_path",
            "value": 332,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "eval_str/field_access",
            "value": 3845,
            "range": "± 37",
            "unit": "ns/iter"
          },
          {
            "name": "eval_str/iterate_100",
            "value": 191655,
            "range": "± 4444",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "127824+zoosky@users.noreply.github.com",
            "name": "Zoo Sky",
            "username": "zoosky"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "7bf75038c988928572138fb9a8ca6f115ffddae3",
          "message": "feat(f006): fidelity write tier v1 — assignment, +=, del, -i (#29)\n\n* feat(f006): fidelity write tier v1 (assignment, +=, del, -i)\n\nAdd a mutation surface to yqr routed entirely through noyalib 0.0.14's\nfirst-class, re-parse-guarded mutators, so edits change only the bytes the\nfilter targets and leave every other byte untouched, or refuse.\n\n- lexer: `=`, `+=`, `|=`, `(`, `)` tokens plus float literals\n- ast: a `Program` layer (`Query` | `Mutate`) with `Mutation`/`Rhs`\n- parser: `parse_program` parses `<path> = rhs`, `<path> += rhs`, `del(<path>)`;\n  read-only `parse` rejects mutations; `|=` is a clear \"not yet supported\" error\n- eval: `resolve_target` / `resolve_assign_target` / `resolve_rhs` locate the\n  single target node (new mapping keys route to the parent for insertion)\n- fidelity: a `FidelityWriter` seam (`src/fidelity/write.rs`) with a noyalib\n  backend mapping `=`/new-key/`+=`/`del` to set_value/insert_entry/push_back/\n  remove; each mutator's Result is the structural-integrity guard\n- cli/main: `-i`/`--in-place` writes back atomically (temp file + rename),\n  errors on stdin or a read-only filter; mutations always use the write path\n\nScalar writes match neighbouring quote style; += / new-key fragments render\nthrough the same Value -> noyalib emission (never a raw user string). A\nmulti-document edit applies to each document whose path resolves and leaves the\nothers byte-identical.\n\nCovers every f006 acceptance criterion (unit + integration + black-box CLI\ntests). Deferred structural edits (f007) and `|=` computed updates (f008) each\nfail with an actionable message. Also files b005 for a pre-existing\n`crossbeam-epoch` advisory reached only through the `criterion` dev-dependency.\n\n* fix(f006): evaluate RHS after target-skip; preserve file mode on -i\n\nCode-review follow-ups:\n\n- apply_to_doc resolved the RHS before checking whether the target resolves\n  in the current document. In a multi-document stream a path RHS that is\n  absent in a document which should be skipped (its target does not resolve)\n  turned that skip into a hard error. Resolve the target first and return\n  early on a skip, then evaluate the RHS.\n- write_in_place created the temp file with default (umask) permissions and\n  renamed it over the original, silently relaxing a restrictive mode (a 0600\n  secret became 0644). Carry the original file's permissions onto the temp\n  before the rename.\n\nRegression tests for both.\n\n* fix(f006): harden write path per multi-agent review\n\nAddress the verified findings from the xhigh code review of the write tier.\n\nCorrectness / security (the `-i` path and RHS):\n- No-match mutation is now a successful no-op (returns input unchanged),\n  matching jq/yq, so `del(.x)` across a batch no longer fails files lacking .x.\n- Reject a float RHS that overflows f64 (`1e999`) at lex time instead of\n  silently emitting the bare token `inf` (which reloads as the string \"inf\").\n- Reject a collection RHS for `+=` / new-key inserts with a clear message\n  rather than splicing mis-shaped multi-line YAML at exit 0.\n- Validate `-i`+stdin / `-i`+read-only-filter BEFORE reading input or applying\n  the mutation, so misuse fails fast instead of hanging or doing throwaway work.\n- write_in_place: resolve symlinks (edit the real file, keep the link); create\n  the temp with owner-only perms before writing so a 0600 secret is never\n  briefly world-readable; fsync the temp before the atomic rename so a crash\n  cannot leave a truncated file. Owner/SELinux/ACL/xattr/hardlink limits of\n  temp+rename are documented.\n\nCleanup:\n- Read queries no longer parse the filter twice: main threads the already\n  parsed Ast via new eval_ast_str / fidelity::run_ast.\n- Extract shared verify_stream_tiles_input and offending_key helpers (were\n  duplicated across the read engine and write adapter).\n- Add PathSeg::key_is_plain so insert_key tests a &str key without allocating.\n\nRegression tests for every fix; README + spec §12.1 updated. The one refuted\ncandidate (emit() fidelity) needed no change: noyalib's Display re-tiles\nverbatim source, not a re-serializer.\n\n* test(f006): cover the temp-file security property and -i stdin guard\n\nAdd binary unit tests for the write-back path:\n- write_private_synced creates the temp with no group/other access, so a\n  restricted file's contents are never exposed via the temp during the write\n  (directly tests the security fix, not just the final file mode).\n- in_place_path rejects stdin / '-' and accepts a real file path.\n\nCloses the test gap for finding #3 (the transient-exposure property was only\ncovered end-to-end via final file mode before).",
          "timestamp": "2026-07-11T08:36:57+02:00",
          "tree_id": "cfc3f32a0d9fcd2b06d160838c4bca6ac2ce03b7",
          "url": "https://github.com/zoosky/yqr/commit/7bf75038c988928572138fb9a8ca6f115ffddae3"
        },
        "date": 1783751898524,
        "tool": "cargo",
        "benches": [
          {
            "name": "parse/nested_path",
            "value": 501,
            "range": "± 12",
            "unit": "ns/iter"
          },
          {
            "name": "eval_str/field_access",
            "value": 5037,
            "range": "± 40",
            "unit": "ns/iter"
          },
          {
            "name": "eval_str/iterate_100",
            "value": 254926,
            "range": "± 9968",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "127824+zoosky@users.noreply.github.com",
            "name": "Zoo Sky",
            "username": "zoosky"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "8ac57afd0fe8d361372b7bef6cbafb7fab29b60f",
          "message": "fix(b005): bump crossbeam-epoch to 0.9.20 to clear RUSTSEC-2026-0204 (#30)\n\n`cargo update -p crossbeam-epoch` moves the transitive pin 0.9.18 -> 0.9.20\n(Rust 1.97-compatible), clearing the advisory that reached yqr only through the\n`criterion` dev-dependency. No manifest or source change is needed. `cargo audit`\nnow exits 0 and the full suite stays green (187 tests); only one Cargo.lock line\nchanged. Marks b005 Resolved in the bug tracker.",
          "timestamp": "2026-07-11T08:59:11+02:00",
          "tree_id": "18ebc9968b686bc44068919442e46362241b69e3",
          "url": "https://github.com/zoosky/yqr/commit/8ac57afd0fe8d361372b7bef6cbafb7fab29b60f"
        },
        "date": 1783753230462,
        "tool": "cargo",
        "benches": [
          {
            "name": "parse/nested_path",
            "value": 511,
            "range": "± 9",
            "unit": "ns/iter"
          },
          {
            "name": "eval_str/field_access",
            "value": 5178,
            "range": "± 47",
            "unit": "ns/iter"
          },
          {
            "name": "eval_str/iterate_100",
            "value": 253928,
            "range": "± 760",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "127824+zoosky@users.noreply.github.com",
            "name": "Zoo Sky",
            "username": "zoosky"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "9de05cb9fbdb3ba55e580150b05fda1936aa1a51",
          "message": "feat(f007): structural delete for multi-line and nested block entries (#31)\n\ndel() now removes multi-line and nested block entries, not just\nsingle-line ones. When noyalib 0.0.14's first-class `remove` refuses an\nentry, yqr falls back to a `replace_span`-based delete that computes the\nentry's owned source lines and commits only if the re-parsed document\nequals the original value minus the target — the structural-integrity\nguard yqr must own, since `replace_span` guarantees only valid YAML, not\nstructure preservation (b004 2.4/2.5).\n\nThe deletion span is always the entry's own whole lines (key/`-` line\nthrough the last deeper-indented content line), so it can never eat a\npreceding comment or a following sibling; the guard backstops any\nresidual case by refusing rather than corrupting. Sole-entry and\nflow-collection deletes are refused with a clear message. Surviving bytes\n(comments, quoting, indentation, CRLF, key order) stay verbatim; `-i`\nwrites the closed-up document back atomically.\n\n- src/fidelity/write/delete.rs: guarded structural-delete fallback\n- src/fidelity/write.rs: hybrid dispatch (remove first, fallback on refusal)\n- tests: unit + integration + cli coverage; flip the old \"refused\"\n  multi-line tests to assert success, keep sole-entry/flow refusals\n- specs: flesh out f007 (delete shipped; comment/rename/reorder deferred),\n  update the status tracker, record the interim fallback in b004\n- docs: README and home.html reflect multi-line/nested delete",
          "timestamp": "2026-07-11T11:27:09+02:00",
          "tree_id": "28b240eb6948d28aae77b86199e6603d1d402c5f",
          "url": "https://github.com/zoosky/yqr/commit/9de05cb9fbdb3ba55e580150b05fda1936aa1a51"
        },
        "date": 1783762102088,
        "tool": "cargo",
        "benches": [
          {
            "name": "parse/nested_path",
            "value": 374,
            "range": "± 12",
            "unit": "ns/iter"
          },
          {
            "name": "eval_str/field_access",
            "value": 3826,
            "range": "± 124",
            "unit": "ns/iter"
          },
          {
            "name": "eval_str/iterate_100",
            "value": 207016,
            "range": "± 9533",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "127824+zoosky@users.noreply.github.com",
            "name": "Zoo Sky",
            "username": "zoosky"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "dbf43e518a014fc7888220833f9b8edc422458cf",
          "message": "fix(b006): correct structural-delete trivia handling and byte fidelity (#32)\n\nThe f007 structural-delete fallback derived the deleted byte range from an\nindentation walk backed only by a semantic Value-equality guard. Because the\nValue model carries no comments or blank lines, the guard was blind to trivia\nand several edits committed a byte-corruption at exit 0.\n\n- Derive the owned range from noyalib's authoritative value span (span_at)\n  instead of an indentation heuristic: a following sibling's comment survives,\n  an interleaved comment goes with its entry, and a keep-chomped (|+) scalar's\n  trailing blank lines are owned (no stray blank line).\n- Recover a same-column block sequence's end from its last item, so the common\n  K8s / GitHub Actions / Ansible list style deletes cleanly instead of being\n  refused.\n- Fold a contiguous same-indent head comment into the delete, so a comment is\n  never silently re-attributed to the following sibling; a blank-detached\n  comment is left in place.\n- Commit via the byte-preserving replace_span (in-place buffer splice) so an\n  untouched node can never be normalized by a parse->emit round-trip.\n- Detect a root-level flow collection for a clear message; thread the wrapped\n  remove error into the fallback's generic message; share walk_value from\n  noyalib.rs; consume the Value in remove_at_path instead of cloning the doc.\n\nAdds regression tests for each case and documents b006 (Resolved).",
          "timestamp": "2026-07-11T11:49:13+02:00",
          "tree_id": "25007a27e8a78dfc961c5623f0b42f444ad76daf",
          "url": "https://github.com/zoosky/yqr/commit/dbf43e518a014fc7888220833f9b8edc422458cf"
        },
        "date": 1783763430389,
        "tool": "cargo",
        "benches": [
          {
            "name": "parse/nested_path",
            "value": 528,
            "range": "± 12",
            "unit": "ns/iter"
          },
          {
            "name": "eval_str/field_access",
            "value": 5040,
            "range": "± 45",
            "unit": "ns/iter"
          },
          {
            "name": "eval_str/iterate_100",
            "value": 260140,
            "range": "± 1725",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "127824+zoosky@users.noreply.github.com",
            "name": "Zoo Sky",
            "username": "zoosky"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "8cccae7487c026346ffabd36b13ce0146ba754a3",
          "message": "feat(f009): byte fidelity by default; replace --preserve with --normalize (#33)\n\n* feat(f009): byte fidelity by default; replace --preserve with --normalize\n\nInvert the read default so byte-preserving fidelity is what users get with\nno flag, and move the classic re-serializing pipeline behind an opt-in\n--normalize. Remove the --preserve/-p flag entirely.\n\nThis aligns the read path with the write tier (already fidelity-by-default)\nand with the product's core promise, closing the lossy-default bug b001 for\nthe default read. The classic pipeline's losses (dropped comments, scalar\ncanonicalization such as 007 -> 7) are now opt-in via --normalize.\n\nThe flip introduces no new error surface: the classic and fidelity paths\nshare the same noyalib value model, so the narrow whole-document refusals\n(e.g. 1 vs \"1\" key collisions) already fail identically under both; per-node\nnon-representability (merges, aliases, special-char keys) still degrades\nvisibly to typed rendering. --engine now selects the backend for the default\nbyte-preserving read; it is inert under --normalize beyond name validation.\n\n- src/cli.rs: drop preserve field, add --normalize; update help + unit tests\n- src/main.rs: flip query dispatch (default fidelity, --normalize opts out)\n- tests/cli.rs: rewrite preserve tests around the new default; add --normalize\n  and --preserve-rejected regression coverage\n- specs: add f009, supersede f005, resolve b001 for the default read, update\n  the feature/bug status trackers\n- docs: README fidelity section, home.html hero + callout, demo, CHANGELOG\n\n* feat(f009): add -N short flag for --normalize",
          "timestamp": "2026-07-11T13:30:51+02:00",
          "tree_id": "58a6578aa175ee2c86a989d65b6cdd151ab0759f",
          "url": "https://github.com/zoosky/yqr/commit/8cccae7487c026346ffabd36b13ce0146ba754a3"
        },
        "date": 1783769529646,
        "tool": "cargo",
        "benches": [
          {
            "name": "parse/nested_path",
            "value": 502,
            "range": "± 73",
            "unit": "ns/iter"
          },
          {
            "name": "eval_str/field_access",
            "value": 5111,
            "range": "± 108",
            "unit": "ns/iter"
          },
          {
            "name": "eval_str/iterate_100",
            "value": 250519,
            "range": "± 887",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "127824+zoosky@users.noreply.github.com",
            "name": "Zoo Sky",
            "username": "zoosky"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "3ff092a3727fa8a581ae2a333acfcfb774d59ab9",
          "message": "chore: release v0.4.0 + reposition around the fidelity write tier (#34)\n\n* chore: release v0.4.0\n\n* docs: reposition around the fidelity write tier (read+edit)\n\nLead the README, crate description, and --help with yqr's differentiator:\nbyte-preserving reads by default plus surgical, guaranteed-clean edits, rather\nthan the read/query-only framing. Move the query-filter reference below the\nfidelity read and surgical-edit sections and rename it from the internal\n'Supported filters (M0)' heading.\n\n* docs: drop skald backend mention from README --engine notes\n\n* docs: drop skald backend mention from --engine doc comment\n\n* docs: state 0.4.0 facts plainly, drop prior-version framing in README",
          "timestamp": "2026-07-11T13:57:02+02:00",
          "tree_id": "bcd8270a8df4be48b5e8aa525f40c9bb95cd492e",
          "url": "https://github.com/zoosky/yqr/commit/3ff092a3727fa8a581ae2a333acfcfb774d59ab9"
        },
        "date": 1783771098920,
        "tool": "cargo",
        "benches": [
          {
            "name": "parse/nested_path",
            "value": 470,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "eval_str/field_access",
            "value": 4620,
            "range": "± 181",
            "unit": "ns/iter"
          },
          {
            "name": "eval_str/iterate_100",
            "value": 247869,
            "range": "± 708",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "127824+zoosky@users.noreply.github.com",
            "name": "Zoo Sky",
            "username": "zoosky"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "f4c889cd2405404c09ddbfdaaa99f5032e1f732c",
          "message": "chore: pin Rust toolchain to 1.97.1 (#35)",
          "timestamp": "2026-07-24T07:55:36+02:00",
          "tree_id": "43bd28ddc8442bc55cb1723ba3387856241173b2",
          "url": "https://github.com/zoosky/yqr/commit/f4c889cd2405404c09ddbfdaaa99f5032e1f732c"
        },
        "date": 1784872628231,
        "tool": "cargo",
        "benches": [
          {
            "name": "parse/nested_path",
            "value": 503,
            "range": "± 20",
            "unit": "ns/iter"
          },
          {
            "name": "eval_str/field_access",
            "value": 5004,
            "range": "± 28",
            "unit": "ns/iter"
          },
          {
            "name": "eval_str/iterate_100",
            "value": 252480,
            "range": "± 1250",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "127824+zoosky@users.noreply.github.com",
            "name": "Zoo Sky",
            "username": "zoosky"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "4763f48ba57cb079f3129e3300f0705cd40c7246",
          "message": "chore(deps): upgrade noyalib 0.0.14 -> 0.0.17 (#40)\n\nRelease content (crates.io / upstream GitHub releases):\n- 0.0.15: loader-parity fixes (DoS-budget parity, key-collision guard\n  re-landed) plus test-coverage hardening\n- 0.0.16: build fix, MSRV 1.86 (yqr pins Rust 1.97.1), dependency refresh\n- 0.0.17: lockstep republish, no core change\n\nThe v0.0.14...v0.0.17 diff touches no cst/ source file, so the CST edit\nAPI is unchanged: the b004 mutation-API gaps remain open; its spec and\nthe bug tracker now reference 0.0.17 as the verified-current upstream.\n\nLockfile delta is noyalib alone (no transitive churn). Full local CI\nmirror passes (fmt, clippy all-features -D warnings, build, test\n--all-features --locked, bench compile, doc, audit); the fidelity\nharness and corpus validation pass, preserving the byte round-trip\nproperty.",
          "timestamp": "2026-07-28T21:27:15+02:00",
          "tree_id": "bcfe0b3aa7565d8611a4deea71bfa281df0558a4",
          "url": "https://github.com/zoosky/yqr/commit/4763f48ba57cb079f3129e3300f0705cd40c7246"
        },
        "date": 1785266926993,
        "tool": "cargo",
        "benches": [
          {
            "name": "parse/nested_path",
            "value": 499,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "eval_str/field_access",
            "value": 5107,
            "range": "± 131",
            "unit": "ns/iter"
          },
          {
            "name": "eval_str/iterate_100",
            "value": 255709,
            "range": "± 905",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "127824+zoosky@users.noreply.github.com",
            "name": "Zoo Sky",
            "username": "zoosky"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "32c13431c6062eae7b06bea96254e72c1edd6b85",
          "message": "feat(f011): remove --engine; noyalib is the only engine (#41)\n\nyqr has settled on noyalib -- alternate engine approaches are retired.\nThe --engine flag had exactly one valid value, so its only observable\nbehaviors were a no-op and an error; it is now rejected by clap like any\nunknown flag, mirroring the retired --preserve.\n\nRemoved end to end:\n\n- CLI: the --engine <ENGINE> flag and its up-front name validation.\n- Library API (breaking): fidelity::BackendId is deleted; fidelity::open,\n  run, run_ast, and write::apply lose their backend parameter, and the\n  FidelityEngine trait drops backend_id(). The object-safe\n  FidelityEngine/FidelityWriter traits remain as the internal boundary\n  (yqr-m002), no longer a runtime choice point.\n- skald: the placeholder BackendId arm, its branch-pointer error message,\n  and the Cargo.toml note are gone; the name is no longer recognized.\n- Corpus/benches: EngineCase loses the per-backend engines field; the\n  corpus Engine enum and backend-mapping helpers are removed. Benchmark\n  ids are unchanged so the gh-pages baseline history stays comparable.\n- Docs: README, the site fidelity callout, and the demo (README +\n  yqr-demo.sh section 6) no longer mention --engine; CHANGELOG records\n  the removal under Unreleased.\n\nSpecs: new yqr-f011 (Done), f004 status notes the flag removal, m005 §6\nrecords the seam collapse, tracker totals updated.\n\nLocal CI mirror passes (fmt, clippy all-features -D warnings, build,\ntest all-features --locked, bench compile, doc, audit); the demo script\nruns clean against the rebuilt binary.",
          "timestamp": "2026-07-28T21:27:55+02:00",
          "tree_id": "e54703a4e146200704a89ed92a433dce1efd142f",
          "url": "https://github.com/zoosky/yqr/commit/32c13431c6062eae7b06bea96254e72c1edd6b85"
        },
        "date": 1785266952757,
        "tool": "cargo",
        "benches": [
          {
            "name": "parse/nested_path",
            "value": 369,
            "range": "± 9",
            "unit": "ns/iter"
          },
          {
            "name": "eval_str/field_access",
            "value": 3772,
            "range": "± 387",
            "unit": "ns/iter"
          },
          {
            "name": "eval_str/iterate_100",
            "value": 207262,
            "range": "± 10601",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "127824+zoosky@users.noreply.github.com",
            "name": "Zoo Sky",
            "username": "zoosky"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "c7d1b225fa07a83d965e4f9ac82350f851f8f643",
          "message": "feat(f012): yqr validate — YAML correctness checking with compiler-style diagnostics (#43)\n\n* feat(f012): yqr validate — YAML correctness checking with compiler-style diagnostics\n\nyqr's first subcommand closes the editing loop: after a surgical,\nhand-made, or agent-made edit, 'yqr validate [--strict] [FILES]...'\nanswers whether a file is still correct YAML, with diagnostics humans\nand agents can act on.\n\nChecks: every document parses on the noyalib CST, and the parsed\ndocuments must reproduce the input byte-for-byte (the a001 fidelity\ninvariant), so a pass certifies parses AND round-trips losslessly.\n--strict adds duplicate mapping keys via DuplicateKeyPolicy::Error.\n\nDiagnostics are rustc-style on stderr: stable codes (Y001 syntax, Y002\nstream integrity, Y101 duplicate key, Y102 stringified-key collision),\n'--> file:line:col' when the parser reports a location, the offending\nsource line with a caret, and '= help:' suggestions -- unresolved\nmerge-conflict markers get a dedicated hint. Exit codes: 0 all valid,\n1 findings, 5 unreadable input; highest wins, every input checked in\none run. Success is silent. The renderer is hand-rolled over noyalib's\ncore error API; no new dependencies.\n\nTwo spec amendments discovered during implementation (recorded in the\nspec's §3.3): the parser refuses stringified-key collisions outright,\nso Y102 is a default finding, not strict-only; and noyalib exposes no\nkey spans, so Y101/Y102 name the key and document instead of a source\nposition (upgradeable when upstream exposes spans).\n\nCLI: the filter form stays the default via\nargs_conflicts_with_subcommands; the filter positional becomes\nOption-typed with the binary enforcing presence (bare 'yqr' remains a\nusage error, exit 2). 'yqr validate <word>' was a filter parse error\nbefore, so no valid invocation changes meaning.\n\nTests: unit tests with golden renderings, black-box CLI tests for every\ncode and exit path, and a corpus guard requiring every corpus document\nto validate cleanly in both modes. Docs: README section, site callout,\nCHANGELOG. Spec f012 set to Done; tracker updated (6 features Done).\n\n* fix(f012): resolve all 15 code-review findings on the validate command\n\nFalse-valid verdicts eliminated:\n- An empty file list is now a usage error (exit 2), not a silent stdin\n  fallback -- a gate whose glob expands to nothing fails loudly.\n- Stdin ('-') is accepted at most once; a second '-' no longer re-reads\n  an exhausted stream as a vacuously valid empty input.\n- Strict mode now walks noyalib's lossless green tree instead of the\n  value layer's duplicate-key policy: every duplicate mapping key is\n  reported in one run -- nested, flow, quoted respellings, and duplicate\n  '<<' merge keys included (the policy exempted merge keys and stopped\n  at the first offence) -- each with the positions of both occurrences.\n\nContract fixes:\n- Non-UTF-8 input is a coded finding (new Y003, exit 1) pointing one\n  past the valid prefix, instead of an exit-5 environment error.\n- clap's auto 'help' subcommand is disabled: 'yqr help' stays an invalid\n  filter (exit 3) instead of becoming an exit-0 success.\n- A flag typed before 'validate' now gets a usage hint naming the\n  subcommand instead of a baffling filter parse error.\n- The filter positional renders as required <FILTER> again\n  (subcommand_negates_reqs + required), matching the error text.\n\nDiagnostics hardened:\n- Merge-conflict markers are detected anywhere in the file on any syntax\n  error; the diagnostic names the first marker and anchors there when\n  the parser reports no location -- full three-marker conflict blocks\n  now hit the advertised hint, not just a marker on the error line.\n- Every position is derived from the error's byte index through a\n  CR-aware line model (\\r\\n, \\n, lone \\r), fixing wrong line numbers\n  and garbled windows for CR-only files.\n- End-of-input errors clamp their source window to the last line, so a\n  truncated file shows context instead of pointing past the file.\n- Located error variants no longer repeat 'at line L, column C' inside\n  the message; unknown anchors surface noyalib's did-you-mean suggestion\n  as help.\n- Tabs in the offending line are expanded before the caret column is\n  computed, keeping the caret aligned; parse-level Y102 collisions name\n  the affected document of a multi-document stream when unambiguous.\n\nvalidate splits into a directory module (mod/render/scan) under the\n500-line rule. Docs (README, site callout, CHANGELOG) now promise\npositions only where they exist and document Y003, explicit stdin, and\nthe strict guarantees; the spec's §3.1/§3.3/§3.4 record the amendments\nand all acceptance criteria are re-checked against the fixed behavior.\n\nFull local CI mirror passes; every review scenario re-verified against\nthe built binary.",
          "timestamp": "2026-07-28T23:17:33+02:00",
          "tree_id": "00e4026e6f8e82dd44c5eb625fb6628f5b8b62cd",
          "url": "https://github.com/zoosky/yqr/commit/c7d1b225fa07a83d965e4f9ac82350f851f8f643"
        },
        "date": 1785273537203,
        "tool": "cargo",
        "benches": [
          {
            "name": "parse/nested_path",
            "value": 505,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "eval_str/field_access",
            "value": 5115,
            "range": "± 41",
            "unit": "ns/iter"
          },
          {
            "name": "eval_str/iterate_100",
            "value": 257749,
            "range": "± 1636",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "zoosky@gmail.com",
            "name": "Zoo Sky",
            "username": "zoosky"
          },
          "committer": {
            "email": "127824+zoosky@users.noreply.github.com",
            "name": "Zoo Sky",
            "username": "zoosky"
          },
          "distinct": true,
          "id": "6dc124c033cc5fa2619d5d9d003c01d5927ba173",
          "message": "chore: release v0.5.0\n\nMinor bump rather than patch: the --engine removal is breaking for both\nthe CLI and the library API (fidelity::BackendId is gone and the\nfidelity entry points lost their backend argument), which under 0.x\nsemver moves the minor.\n\nCHANGELOG gains the 0.5.0 section -- the validate subcommand, the\n--engine removal, the noyalib 0.0.14 -> 0.0.17 engine upgrade, the clap\nand transitive dependency refresh, and the toolchain point release.",
          "timestamp": "2026-07-29T14:09:14+02:00",
          "tree_id": "7ef5261393b772d860b4410a7b022e45f8579b46",
          "url": "https://github.com/zoosky/yqr/commit/6dc124c033cc5fa2619d5d9d003c01d5927ba173"
        },
        "date": 1785327054589,
        "tool": "cargo",
        "benches": [
          {
            "name": "parse/nested_path",
            "value": 534,
            "range": "± 11",
            "unit": "ns/iter"
          },
          {
            "name": "eval_str/field_access",
            "value": 5150,
            "range": "± 72",
            "unit": "ns/iter"
          },
          {
            "name": "eval_str/iterate_100",
            "value": 257082,
            "range": "± 4759",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "zoosky@gmail.com",
            "name": "Zoo Sky",
            "username": "zoosky"
          },
          "committer": {
            "email": "127824+zoosky@users.noreply.github.com",
            "name": "Zoo Sky",
            "username": "zoosky"
          },
          "distinct": true,
          "id": "64db2cedb5e7ed1219cdcb5e77dda5837ea96243",
          "message": "docs(b004,f013): record noyalib#226, the PR fixing the remove()-trivia ask\n\nnoyalib#225 is answered by a PR the same day: remove() now derives its\nentry range from the same value-span boundary span_at reports, so the\nhead comment, the keep-chomped blanks, and the following sibling's\ncomment all land on the right side of the deletion. Nine tests cover the\nthree fixes and the preserved behaviours; the decisive check is that\nyqr's own suite passes with del routed back through upstream remove\nagainst the patched crate — the four tests that found the divergence\nincluded.\n\nAdopting it is deliberately not part of f013: option (b) becomes correct\nonly once the fix ships in a release yqr can pin.",
          "timestamp": "2026-08-02T13:27:07+02:00",
          "tree_id": "0b1405072ed0cc576698d72b6ac51e2560835bb3",
          "url": "https://github.com/zoosky/yqr/commit/64db2cedb5e7ed1219cdcb5e77dda5837ea96243"
        },
        "date": 1785670107037,
        "tool": "cargo",
        "benches": [
          {
            "name": "parse/nested_path",
            "value": 509,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "eval_str/field_access",
            "value": 5045,
            "range": "± 43",
            "unit": "ns/iter"
          },
          {
            "name": "eval_str/iterate_100",
            "value": 258731,
            "range": "± 3046",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "zoosky@gmail.com",
            "name": "Zoo Sky",
            "username": "zoosky"
          },
          "committer": {
            "email": "127824+zoosky@users.noreply.github.com",
            "name": "Zoo Sky",
            "username": "zoosky"
          },
          "distinct": true,
          "id": "fad673e1b000c374a2411feb78fe29fe02fddf13",
          "message": "fix(b009): keep CRLF documents CRLF, and correct the write-tier docs\n\nReview of the previous commit turned up a second silent-corruption case in the\nsame two functions, plus several claims in the new docs that do not hold.\n\nb009: the insertion mutators terminate a new line with '\\n' whatever the\ndocument uses, so new-key assignment and '+=' gave a CRLF file one bare LF per\nadded line -- at exit 0, so '-i' wrote it. b004 2.5 had recorded the upstream\nbehaviour but it was never filed, which is how this branch came within one\nreview of setting the bug tracker to \"Open: none\" while shipping it.\n\nemit() now restores the convention for documents that were wholly CRLF at open\ntime. That is exact rather than heuristic: such a document has no bare '\\n' of\nits own, so every bare '\\n' in the output is one the edit added, and an\nuntouched document has none. A mixed-ending document is left alone -- there is\nno convention to restore and guessing one would be its own unasked-for rewrite.\nRead, set_value and del were never affected; five byte-exact tests.\n\nDoc and consistency corrections, each verified against the upstream source or\nthe built binary:\n\n- The module doc called all three typed mutators \"oracle-guarded\". set_value is\n  write_span -> format_value_for_site -> replace_span with no load-back oracle;\n  only the two insertion mutators have one. The previous commit's own CHANGELOG\n  proves the gap -- '.k = \"\\n\"' wrote a wrong value through set_value with\n  nothing catching it. Now stated per mutator, with the weaker guarantee called\n  out on the trait method too.\n- delete()'s comment justified not delegating to remove() with three trivia\n  divergences that 0.0.19 fixed -- via yqr's own noyalib#226. The same commit\n  updated four spec files to say exactly that and left the code contradicting\n  them. Restated: the reason is churn, not semantics.\n- set_value bypassed insertable(), so a collection RHS on an existing key\n  surfaced the engine's own refusal naming 'set' and \"fragment\" -- APIs yqr does\n  not expose -- and labelled it a parse error for input that parses. All three\n  write paths now report the scalar-only limit in yqr's words.\n- Rule 19: \"(bug b008)\" appeared in a /// doc comment, which renders in cargo\n  doc. Moved to a plain // comment. It was the only such hit in src/.\n- The insert_key key guard's comment gave the fragment-era reason. The typed\n  tier can splice a dotted key; what yqr cannot do is address one afterwards.\n  Restated, and filed in f007 6 as worth lifting -- it is the Kubernetes\n  label/annotation case.\n- Stale test comment claiming a collection has no expressible form.\n\nTests the review found owed: round-trip cases for the two Emit fixes the\nCHANGELOG advertises (they arrived via Cargo.toml, so nothing in yqr would\ncatch their return), a byte assertion on the quoting test whose spec text\nalready claimed one, and the collection-refusal wording.\n\nb008 6 no longer claims the corpus gap is closed -- the unit tests close it at\nthe unit level; m003's byte-exact EngineCase tier still has no multi-line\ninsert. Tracked in f007 6 alongside the two lifting decisions.\n\n163 lib tests pass; full local CI mirror green including cargo audit.",
          "timestamp": "2026-08-13T19:29:44+02:00",
          "tree_id": "791d5f48e2d6e9beabf8e21941343b366886fbf4",
          "url": "https://github.com/zoosky/yqr/commit/fad673e1b000c374a2411feb78fe29fe02fddf13"
        },
        "date": 1786642270649,
        "tool": "cargo",
        "benches": [
          {
            "name": "parse/nested_path",
            "value": 363,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "eval_str/field_access",
            "value": 3732,
            "range": "± 83",
            "unit": "ns/iter"
          },
          {
            "name": "eval_str/iterate_100",
            "value": 199953,
            "range": "± 2976",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "zoosky@gmail.com",
            "name": "Zoo Sky",
            "username": "zoosky"
          },
          "committer": {
            "email": "127824+zoosky@users.noreply.github.com",
            "name": "Zoo Sky",
            "username": "zoosky"
          },
          "distinct": true,
          "id": "991a67241cb8804c2e2ec168ce025b6d720d3251",
          "message": "chore: release v0.5.1",
          "timestamp": "2026-08-14T07:22:42+02:00",
          "tree_id": "83cd4a64155b25d39f0e77a546e83e4bea8e8413",
          "url": "https://github.com/zoosky/yqr/commit/991a67241cb8804c2e2ec168ce025b6d720d3251"
        },
        "date": 1786685040376,
        "tool": "cargo",
        "benches": [
          {
            "name": "parse/nested_path",
            "value": 513,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "eval_str/field_access",
            "value": 5209,
            "range": "± 23",
            "unit": "ns/iter"
          },
          {
            "name": "eval_str/iterate_100",
            "value": 265663,
            "range": "± 845",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "127824+zoosky@users.noreply.github.com",
            "name": "Zoo Sky",
            "username": "zoosky"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "e8759cf006757ffedac4d7b47dfaff7aac02c15c",
          "message": "chore(deps): adopt noyalib 0.0.22 and delete the b009 CRLF workaround (#62)\n\n0.0.22 carries one functional change, yqr's own noyalib#261 (merged\nunmodified 2026-08-14): a splice now takes the document's own line break\ninstead of assuming \\n, the same way it already took the indentation.\n\nThat subsumes the workaround f014 added -- a pass over the emitted string\nthat re-terminated the lines an edit introduced for documents that were\nwholly CRLF at open time. NoyalibWriter loses the crlf field, is_all_crlf,\nrestore_crlf, and the branch in emit, which is now a plain concatenation.\n\nKeeping both mechanisms would only add a place for them to disagree. The\ndeletion is measured, not assumed: with the workaround removed, three of\nthe five CRLF tests fail against a temporary 0.0.21 pin and pass on\n0.0.22. Those five survive unchanged and now pin the engine -- neither\nthe corpus nor the fidelity harness edits a CRLF document, so nothing\nelse here would catch a regression.\n\nSpecs: f015 (this adoption), b009 resolved and its delete-when-upstream-\nlands instruction carried out, f014 4 records that the #221 correction\nwas accepted upstream.",
          "timestamp": "2026-08-15T22:55:45+02:00",
          "tree_id": "0d91bb5446eeab170d35a4619783f53a2ee57dfb",
          "url": "https://github.com/zoosky/yqr/commit/e8759cf006757ffedac4d7b47dfaff7aac02c15c"
        },
        "date": 1786827425498,
        "tool": "cargo",
        "benches": [
          {
            "name": "parse/nested_path",
            "value": 518,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "eval_str/field_access",
            "value": 5070,
            "range": "± 226",
            "unit": "ns/iter"
          },
          {
            "name": "eval_str/iterate_100",
            "value": 247594,
            "range": "± 1435",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "127824+zoosky@users.noreply.github.com",
            "name": "Zoo Sky",
            "username": "zoosky"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "41041d40cbcf41ba71a6885887d52ad6ef633267",
          "message": "docs(specs): settle the delete-delegation question, measured on 0.0.22 (#63)\n\nf013 3.2, f014 3.4 and b004 6.4 each carried 'call upstream remove\ninstead of yqr's delete path' as cheap to revisit. Revisited on the\n0.0.22 pin, on its own rather than inside another change.\n\nMeasured: with delete routed to Document::remove, 161 of 163 lib tests\npass and every integration suite passes. Both failures are flow cases\nwhere upstream also refuses -- only the diagnostic wording differs. Every\nb006 case agrees, so 'churn concentrates here', the reason previously on\nrecord, no longer describes the semantics. yqr's own noyalib#226 is why.\n\nThe decision stands on grounds that do not depend on upstream being\nbehind: the independent implementation is the differential oracle that\nmade those divergences measurable in the first place, and swapping\nimplementations is a different trade from f015's deletion of a redundant\npass over the engine's own output. No longer an open item -- reopen on a\nnew argument, not on upstream improving further.\n\nThe delete() comment said 'revisit deliberately' and would otherwise\ncontradict the specs, so it carries the settled reasoning now.",
          "timestamp": "2026-08-15T23:11:04+02:00",
          "tree_id": "e5187a15980eaeb75001664d0da0f53af20f6484",
          "url": "https://github.com/zoosky/yqr/commit/41041d40cbcf41ba71a6885887d52ad6ef633267"
        },
        "date": 1786828344945,
        "tool": "cargo",
        "benches": [
          {
            "name": "parse/nested_path",
            "value": 514,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "eval_str/field_access",
            "value": 5174,
            "range": "± 18",
            "unit": "ns/iter"
          },
          {
            "name": "eval_str/iterate_100",
            "value": 263671,
            "range": "± 1314",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "127824+zoosky@users.noreply.github.com",
            "name": "Zoo Sky",
            "username": "zoosky"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "dfaf994c6d790b33e407095ddebaebb86881cd4c",
          "message": "feat(write): rename a key with key(<path>) = \"new\" (a002 slice 1) (#67)\n\nyqr's path grammar addresses value nodes and only value nodes, so until now\nthere was no filter that could say \"the key of this entry\". Renaming meant\ndeleting the entry and writing it back, which loses its position in the\nmapping and its comments. a002 settled the grammar; this is its first\nslice, and the whole new path -- selector, Target, one upstream call --\nlands under the operation with the fewest cases.\n\n    key(.metadata.name)              read the key token\n    key(.metadata.name) = \"title\"    rename it in place\n\nThe rename rewrites the key token and nothing else: the value keeps its\nspelling, the entry keeps its position, and the head and inline comments\nstay put. Routed to noyalib's rename_key, which matches the neighbouring\nquote style and carries a re-parse guard.\n\nThe read deliberately does *not* come from the resolved Path's last\nsegment, which is the obvious shortcut and reports the wrong thing.\nPathSeg::Key is stored decoded, so it is the string the filter named rather\nthan the bytes the document holds: a key authored \"a\" would read back a,\nand a key reached through a << merge would read back a token that appears\nnowhere in the file. It goes through Document::key_span and the existing\nread seam instead, so key(...) prints the bytes that are there like every\nother read -- and key_span returning None is both the source of the bytes\nand the test for whether there are any.\n\nReads stay total (a002 4.4): a sequence item, a merge-produced key, an\nalias site and an absent path all read null rather than failing a batch,\neven where the matching `=` refuses.\n\nGrammar notes. `key` is recognised only in function position, so .key is\nstill a field access -- along with .swap, .move, .del and the three comment\nwords, all seven in one test, because swap and move are ordinary YAML field\nnames. del's argument is unchanged and still takes a pipeline, so\ndel(.a | .b) parses and deletes as before; what is new is that it takes a\nTarget, which is what makes del(key(...)) expressible and therefore\nrefusable with a reason rather than a syntax error. The unimplemented\ncomment selectors are recognised too, only so the error names them.\n\nOne trap found while building it, recorded in a002 9 and f007 7.2: value\nassignment resolves through resolve_assign_target, whose absent-leaf branch\n*creates* a mapping key. That is right for .a.b = 1 and wrong for a rename,\nwhere an absent path means there is no key to rename -- so the rename uses\nthe plain resolver and skips the document, as del does. The comment slice\nmeets the same fork.\n\nOne edge documented rather than solved: a key holding `.` or `[` is\nunaddressable, so key(...) on one reads null -- the same answer as \"no\nkey\". Reads are total and there is no correct typed fallback, so the guide\nsays so plainly. It resolves when the dotted-key item does.\n\nCoverage: 13 write-path unit tests, 4 on key_bytes, 9 on the grammar, 10\nblack-box CLI tests including -i and the refusal-leaves-the-file-untouched\ncontract, and 3 shared-corpus EngineCases -- one a merge-produced key, the\ncase that separates a document read from an echo. Local CI green.\n\nPublic API: Program::Query and Mutation::Assign/Delete now carry a Target,\na breaking change to the library surface (minor bump pre-1.0, m001 3).",
          "timestamp": "2026-08-17T22:34:28+02:00",
          "tree_id": "4d4a427bd43e6b268966b4b87b8b345432818e8d",
          "url": "https://github.com/zoosky/yqr/commit/dfaf994c6d790b33e407095ddebaebb86881cd4c"
        },
        "date": 1786998939286,
        "tool": "cargo",
        "benches": [
          {
            "name": "parse/nested_path",
            "value": 393,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "eval_str/field_access",
            "value": 4012,
            "range": "± 49",
            "unit": "ns/iter"
          },
          {
            "name": "eval_str/iterate_100",
            "value": 199418,
            "range": "± 718",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "127824+zoosky@users.noreply.github.com",
            "name": "Zoo Sky",
            "username": "zoosky"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "4c827984ca4d01ae4d0de79fe3d930b6e913d4d4",
          "message": "chore(deps): adopt noyalib 0.0.23; measure the delete-delegation question (#69)\n\n0.0.23 published 2026-08-17. The pin moves, the lockfile shows that one\ncrate and nothing else, and the whole suite passes untouched.\n\nb010 is fixed, and it is yqr's own commit: the reorder trivia change\nlanded as d397330 via upstream #271 and ships here, so an item's inline\nand head comments now travel with it. Verified against the published\ncrate rather than the branch, across all seven shapes including the\nno-final-newline case. That unblocks a002 slice 3, which leaves slices 2\nand 3 as implementation with nothing waiting on upstream.\n\nThe measurement f007 6 has owed since it settled \"delegate delete to\nupstream remove: no\" is run here, per test rather than in aggregate,\nbecause the aggregate is what hid the shape last time. Delete was routed\nto Document::remove on this branch, the suite run, and the patch\nreverted; the tree contains only the pin bump.\n\nSeven failures, all one shape: yqr refuses, upstream now succeeds. Five\nsole-entry, two flow-member. Not one is a trivia or fidelity divergence,\nand every other test in every suite passes. That kills the premise the\n0.0.22 record rested on -- it said the only two failures were flow cases\nwhere upstream also refused and only the diagnostic differed.\n\nBut the two halves are not one decision, which is the new information.\nThe flow-member output is exactly what a001 would want: one separator\ngoes with the member, from the correct side. The sole-entry output is\ncorrect in value and wrong in trivia -- the span it replaces begins below\nthe entry's head comment, so a comment that documented the removed entry\nsurvives and now documents an empty `{}`. Measured in every shape:\nsingle comment, contiguous run, and a document-level comment above a\nsingle-key document. An inline comment is correctly removed. That is the\nb006/b010 failure class a third time, found the same way each time.\n\nSo 5 stays open deliberately, with the evidence in front of it and a\nfourth option the original framing did not have: delegate the flow class,\nimplement the sole-entry class, each half going to whichever\nimplementation is already correct for it. Also flagged there as a scope\nquestion that survives any of them: whether `del` of a sole entry should\nwrite `{}` at all, given it turns a single-key document into `{}`.\n\nRe-checked because resolve_span and entry_line_span both changed in this\nrelease: all six b006 trivia cases still agree with delete_entry,\nblank-detached comment included. The trailing-newline defect upstream\nfound while building 0.0.23 does not reach yqr.\n\nb010 and b000 move to Resolved; the Open section is empty again. 4.4 is\nworth filing upstream regardless of what yqr decides, and is tracked in\n7's criteria.",
          "timestamp": "2026-08-17T22:55:21+02:00",
          "tree_id": "76f8adae5f193592f162d8ad0e03db333735a528",
          "url": "https://github.com/zoosky/yqr/commit/4c827984ca4d01ae4d0de79fe3d930b6e913d4d4"
        },
        "date": 1787000206107,
        "tool": "cargo",
        "benches": [
          {
            "name": "parse/nested_path",
            "value": 527,
            "range": "± 12",
            "unit": "ns/iter"
          },
          {
            "name": "eval_str/field_access",
            "value": 5178,
            "range": "± 88",
            "unit": "ns/iter"
          },
          {
            "name": "eval_str/iterate_100",
            "value": 251520,
            "range": "± 1482",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "127824+zoosky@users.noreply.github.com",
            "name": "Zoo Sky",
            "username": "zoosky"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "e21a9dc34d52e1a8e3090eff7f527420b13b9d6a",
          "message": "feat(write): support sole-entry and flow-collection deletes (f016 §5) (#70)\n\n* feat(write): support sole-entry and flow-collection deletes (f016 5)\n\nThe two classes delete refused. f016 4 measured what delegating each\nwould buy, and the answer differed per class, so each half goes to\nwhichever implementation was already correct for it.\n\nFlow members are delegated to noyalib's `remove`. Upstream owns the\nseparator arithmetic -- exactly one comma, from the correct side -- and\nit measured clean. yqr has no flow implementation of its own, so\nre-deriving it would produce a second copy rather than a second opinion.\nThat is f007 6's differential-oracle argument applied in the direction it\nusually is not.\n\nSole entries are implemented here. Deleting the bytes would leave a\ndangling `a:`, which re-parses as null -- a type change, not a removal --\nso the collection is written out explicitly at the entry's own\nindentation and line terminator. Kept in this module because the range\nthat has to be replaced includes the entry's head-comment run, and\nupstream's own sole-entry path replaces the *collection's* span, which\nbegins below it. Delegating would have stranded a comment describing the\nremoved entry above an empty `{}`. Filed upstream as noyalib#280; yqr\ngets it right by construction, since owned_line_span already computes\nthat range.\n\nThe change turned out to be small because the range was already correct:\nthe same span is spliced, only the replacement text differs -- empty for\nan ordinary delete, `<indent>{}<nl>` for a sole entry. The existing\nre-parse guard needed nothing: remove_at_path already yields an empty\ncollection for this case, so the oracle compares against the right\ndocument unchanged.\n\nOn the scope question, whether `del` of a sole entry should write `{}` at\nall: yes. The objection was that it injects flow syntax into a block\ndocument, and that does not survive scrutiny -- an empty block collection\nhas no block spelling, so `{}` is not a style being chosen, it is the only\nthing that can be written. jq and yq both do it. The refusal was a\ncapability gap protecting the user from nothing. The cost is accepted and\nrecorded: del(.only) on a single-key file rewrites it to `{}`.\n\nFour refusal tests became behaviour tests, and thirteen more cover the\nshapes: flow member first/middle/last, root-level flow sequence, sole\nmember of a flow collection, sole mapping entry, sole sequence item,\nsingle-key document, head-comment travel, blank-detached comment\nsurvival, CRLF, and a file with no final newline. The one CLI test that\nused sole-entry as its example of a refusal now uses the dangling-alias\ncase, which still refuses.\n\nGuide updated, both examples run as printed. Local CI green.\n\n* fix(write): indent the emptied collection under its key; detect root flow properly\n\nReview of the f016 5 work found two real defects in it, one of them the\nfailure class yqr exists to refuse.\n\n**A sole-item delete of a same-column block sequence emitted invalid\nYAML.** The empty collection took its indentation from the deleted entry's\nown line, and a block sequence written at its key's own column -- `on:` /\n`- push`, the GitHub Actions idiom -- has an indent equal to the key's. So\n`del(.on[0])` produced `on:` / `[]`, where `[]` is a block-mapping value at\nits key's column. noyalib accepts that and PyYAML rejects it\n(\"could not find expected ':'\"), which means the re-parse guard could not\ncatch it and `yqr validate` called the result clean. At exit 0, with -i\nwriting a file the rest of the toolchain cannot read.\n\nThe empty collection is a block-mapping value, so it must sit strictly\ndeeper than its key. It now does: the entry's own indent is used when it\nalready qualifies, and otherwise the parent key's column plus a step. Every\nexisting shape is unchanged.\n\n**Root-level flow detection was defeated by `---` or a leading comment.**\nThe check sniffed raw source bytes, so an explicit-start document fell into\nthe block path and refused with a misleading message. It now asks the\nparsed document for the parent node's bytes, root included -- `get(\"\")`\nreturns the root node and skips markers and comments -- which also collapses\nthe special case, since the root is now just the empty parent path.\n\nThree smaller items from the same review: docs/content/index.md still said\nboth classes were refused (rule 15 -- the guide was updated, the landing\npage was not); the changelog had grown a second `### Added` under\n[Unreleased]; and two comments still described delete as never routing to\nupstream `remove`, which stopped being true when flow items were delegated.\n\nOne further finding, filed rather than fixed here: the reviewer noted flow\ndeletes only work on single-line flow collections, and the reason turns out\nto be that noyalib cannot **parse** a multi-line one at all -- valid YAML\nthat PyYAML accepts and yqr refuses to open, identity filter included. That\nis a read-path defect rather than a delete limitation, and it is now b011.\n\nFive regression tests: same-column sequence at root and nested, root flow\nbehind `---` and behind a comment, and the ordinary shapes re-asserted.\nLocal CI green; both new guide examples still print what the docs claim.",
          "timestamp": "2026-08-18T20:17:05+02:00",
          "tree_id": "6a620e60f98cb29e61d37ef0c12f587e7a317e27",
          "url": "https://github.com/zoosky/yqr/commit/e21a9dc34d52e1a8e3090eff7f527420b13b9d6a"
        },
        "date": 1787077103787,
        "tool": "cargo",
        "benches": [
          {
            "name": "parse/nested_path",
            "value": 529,
            "range": "± 23",
            "unit": "ns/iter"
          },
          {
            "name": "eval_str/field_access",
            "value": 5138,
            "range": "± 16",
            "unit": "ns/iter"
          },
          {
            "name": "eval_str/iterate_100",
            "value": 261665,
            "range": "± 1536",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "127824+zoosky@users.noreply.github.com",
            "name": "Zoo Sky",
            "username": "zoosky"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "8b998fa2ca8fc0f3858459990660e9d3d9dd094f",
          "message": "feat(write): edit comments with line_comment / head_comment (a002 slice 2) (#71)\n\n* feat(write): edit comments with line_comment / head_comment (a002 slice 2)\n\nThe second slice of the addressing grammar. Both selectors read, set and\ndelete, and both compose with del() the same way key() does.\n\n    line_comment(.spec.replicas) = \"tuned\"    the # after the value\n    head_comment(.spec) = \"why\\nthis\"          the block above the entry\n    del(line_comment(.spec.replicas))\n\nReading strips the # and exactly one leading space, which is what makes\nset and read exact inverses -- a002 4.3's round-trip property, pinned as\nan executable CLI test over bodies with inner spaces, leading spaces, a\n'#' and a ':'. An empty body writes a bare '#'; only del() removes, so\nboth remain reachable.\n\nThe work is the pre-checks, not the calls. Three measured cases where\nupstream's guard answers a different question from the one the filter\nasked, all of them silent wrong results:\n\n  - An entry whose value starts on the next line has a single-line *value\n    span*, so upstream's guard does not fire and the comment lands on the\n    child's line; removal deletes the child's comment. Refused both ways,\n    on one comparison between key_span and span_at.\n  - A head block detached by a blank line is reported by comments_at, so\n    delegating would replace or delete a comment documenting whatever came\n    before. Refused; read is null.\n  - A *partly* detached block generalizes that, and one check covers both:\n    yqr computes the contiguous same-indent run itself and refuses when it\n    differs from comments_at().before, which means the edit would reach\n    bytes the path does not name.\n\nThe removal no-op is detected rather than enumerated, and that is the\ndesign decision worth flagging. Upstream's removers return Ok(()) on an\nunresolved path, a missing comment, and every shape their setters refuse.\nListing those shapes would put an upstream-owned list in yqr's source,\nfree to drift silently. Instead a removal checks afterwards that the\ncomment is gone and refuses when it is not -- which covers any such shape\nwithout naming them, and needs no rollback, since the document is\nuntouched in exactly that case.\n\nfoot_comment now parses and is refused with its reason (a002 8) rather\nthan reporting an unexpected token; the selector words are table-driven so\nthe three of them, and key, share one recognition path. None is a\nreserved word: .line_comment, .head_comment and .foot_comment still read\nfields, with a test.\n\nOne bug found on the way, recorded in a002 9 and f007 8.4: the attached-run\nwalk measured a sequence item's indent from its value, which sits past\n'- ', so a head comment aligned with the dash never matched and every item\nread null. delete_entry had this right already; this path had to learn it\nseparately.\n\nTwelve write-path unit tests, three parser tests, nine CLI tests and three\ncorpus cases. Guide updated; every example in it was run and prints what\nthe docs claim. Local CI green.\n\n* fix(read): a total read must not panic; extend the line guard to sequence items\n\nReview of the slice-2 work found two defects in it, both mine, and both in\nthe part the slice exists for.\n\n**A documented-total read panicked.** attached_head_len counts source lines\nwhile comments_at().before comes from the CST, and an alias-valued entry\nmakes the two disagree -- `a: &b 1` / `# c` / `c: *b` reports fewer\ncomments than there are lines above the entry. Taking a tail longer than\nthe list overflowed the subtraction (exit 101 in debug; an out-of-range\nslice panic in release). a002 4.4 says a read must never fail a batch, and\na panic is worse than any error it could have returned. A disagreement now\nreads null, because it means yqr cannot establish ownership. The write path\nwas already safe here, since check_comment_site compares the counts before\nusing either.\n\n**The value-starts-on-the-next-line guard was bypassed for sequence\nitems.** It asked only whether the entry had a key token on the value's\nline, and returned true for every sequence item -- I reasoned that an item\nalways sits on its own line. A bare `-` with the value below it is the\ncounterexample, and it is the mapping defect exactly:\n\n    xs:\n      -\n        a: 1  # child\n\nset rewrote the child's comment, del deleted it, and read reported it, all\nat exit 0. So the guard this slice was written to add was missing for half\nits cases. Both the guard and the head-comment walk now resolve an entry's\nmarker the same way -- key token, or `-` indicator via dash_before -- which\nis the same lesson twice in one file.\n\nThree smaller items from the same review. The head-comment refusal asserted\n\"separated by a blank line\" for any count mismatch, including an\nindentation difference or the alias case above, so it named a cause it had\nnot established; it now describes what the check actually knows. CommentKind\nwas inserted between the FidelityWriter trait's doc block and the trait,\nsilently reassigning five paragraphs to the enum -- the same displacement\nthe noyalib reorder PR had, so the lesson evidently needed repeating. And\nthe guide and changelog claimed setting and reading are \"exact inverses\",\nwhich holds write-then-read but not the other way: an authored `#note`\nreads as `note` and writes back as `# note`.\n\nFour regression tests, and f007 8.4 now records all three bugs, since each\nwas found by something disagreeing rather than by a test.",
          "timestamp": "2026-08-18T20:57:14+02:00",
          "tree_id": "9a931ba00989a1f6659a732f553d64f1322f2b68",
          "url": "https://github.com/zoosky/yqr/commit/8b998fa2ca8fc0f3858459990660e9d3d9dd094f"
        },
        "date": 1787079517472,
        "tool": "cargo",
        "benches": [
          {
            "name": "parse/nested_path",
            "value": 524,
            "range": "± 11",
            "unit": "ns/iter"
          },
          {
            "name": "eval_str/field_access",
            "value": 5249,
            "range": "± 46",
            "unit": "ns/iter"
          },
          {
            "name": "eval_str/iterate_100",
            "value": 266611,
            "range": "± 2169",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "127824+zoosky@users.noreply.github.com",
            "name": "Zoo Sky",
            "username": "zoosky"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "f8f3df0430b7e56061ae62f2c067f3364686a692",
          "message": "feat(write): reorder a sequence with swap / move (a002 slice 3) (#72)\n\nAn ordering is the one edit a path cannot name -- there is no path that\nmeans \"third\" -- so it ships as a verb with arguments rather than as a\nselector wrapping a path:\n\n    swap(<path>; i; j)        exchange two items\n    move(<path>; from; to)    move one, shifting the rest\n\nCosts the grammar one token, `;` (jq's separator; `,` stays reserved for\nthe stream operator) and no reserved words: `swap` and `move` are only\nverbs directly before `(`, so `.swap` and `.move` still read fields.\nNegative indices resolve through the same function `.[-1]` resolves\nthrough, so the two cannot drift apart.\n\nEach verb is one engine call, and only because of b010: noyalib's\nreorder mutators used to exchange value bytes only, leaving every\ncomment to document whichever item landed beneath it -- at Ok, at exit\n0, and past the engine's guard by construction, since it compares typed\nvalues. yqr argued the semantics, wrote the fix, and it shipped in\n0.0.23. The property is still a yqr test: one yqr sells and does not own\nis the one worth pinning against engine drift.\n\nWhat yqr owns around the call is the sequence length (a negative index\nresolves against it, so it is a precondition rather than something to\nlearn from a refusal), the index resolution, and two refusals -- an\nindex outside the sequence, and a path naming something that is not one.\nDiagnostics spell the path as a filter does, since the engine's root\npath is the empty string.\n\nImplementation in src/fidelity/write/reorder.rs, a sibling of delete.rs\nunder the same rule 9 split; m002 section 8 records the further split\nwrite.rs still owes. Also drops the five internal spec references that\nhad accumulated in Rust doc comments, which rule 19 forbids.",
          "timestamp": "2026-08-18T21:47:08+02:00",
          "tree_id": "3f57c77c3f95243c5e45a7c225391b365a4f18c9",
          "url": "https://github.com/zoosky/yqr/commit/f8f3df0430b7e56061ae62f2c067f3364686a692"
        },
        "date": 1787082500169,
        "tool": "cargo",
        "benches": [
          {
            "name": "parse/nested_path",
            "value": 308,
            "range": "± 17",
            "unit": "ns/iter"
          },
          {
            "name": "eval_str/field_access",
            "value": 3111,
            "range": "± 139",
            "unit": "ns/iter"
          },
          {
            "name": "eval_str/iterate_100",
            "value": 162054,
            "range": "± 1610",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "127824+zoosky@users.noreply.github.com",
            "name": "Zoo Sky",
            "username": "zoosky"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "da9a33976bccad4591ae55d2b2663a206e5e86fa",
          "message": "test(corpus): add a write tier to the shared corpus (m003) (#73)\n\nThe corpus had two case tiers and both were read-only by construction:\nEngineCase runs through fidelity::run, which reaches parser::parse, which\nrejects a mutation by design. So no edit was covered at all -- b008 §6\nfiled this as a missing multi-line-insert case, but the gap was a level up.\n\nAdds WriteCase / WriteExpect and write_cases(): 31 cases over the genuine\ndocuments, at least one per shipped write operation (assign, insert, +=,\ndel, key rename, comment set/remove, swap/move, CRLF, multi-doc), plus\nseven refusals, one per integrity guard. A case states the spans it\nrewrites; the checker builds the expected document from the input, so\nevery byte the case does not name is asserted unchanged. Each successful\noutput is additionally run through validate in strict mode.\n\nBoth consumers pick the tier up: corpus_validation gains\nwrite_corpus_edits_only_the_targeted_bytes and folds the write docs and\nids into the two cross-cutting tests; corpus_bench gains corpus/write_all\nand corpus/scale_write, and routes write filters through parse_program in\ncorpus/parse_all -- parse rejects them, so timing them any other way times\nthe error path.\n\nTwo real documents were needed and added: a workflow written with flow\ncollections (block documents cannot reach the flow member paths) and a\nCRLF config (a block-string literal would spell the terminator \\n and\nquietly test nothing).\n\nThe tier found two upstream defects on its first run, both filed and\npinned as they behave:\n\n- b012: a new key cannot be inserted into a mapping whose keys all hold a\n  `.` -- the standard Kubernetes label block -- and the refusal blames a\n  `<<` merge the file does not contain. Upstream composes each candidate\n  anchor key back into a path string and re-parses it.\n- b013: an inserted scalar takes the document's dominant quote style, a\n  vote in which plain scalars do not count, so one quoted line anywhere\n  decides the spelling at every later edit site. This is the b008 shape\n  exactly: the unit test pinning the multi-line append passes only\n  because its toy document happens to contain no quoted scalar.\n\nThe Kubernetes guide promised the b012 edit in \"Other edits you can make\ntoday\"; its limitations section now says what actually happens.\n\nAlso drops a sentence from write::apply's doc comment that contradicted\nthe paragraph below it (and the behaviour): a mutation matching no\ndocument is a no-op, not an error.",
          "timestamp": "2026-08-19T06:40:18+02:00",
          "tree_id": "e2dce508611d0b944eb286226120469da09ae024",
          "url": "https://github.com/zoosky/yqr/commit/da9a33976bccad4591ae55d2b2663a206e5e86fa"
        },
        "date": 1787114500090,
        "tool": "cargo",
        "benches": [
          {
            "name": "parse/nested_path",
            "value": 509,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "eval_str/field_access",
            "value": 5122,
            "range": "± 30",
            "unit": "ns/iter"
          },
          {
            "name": "eval_str/iterate_100",
            "value": 257075,
            "range": "± 2794",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "127824+zoosky@users.noreply.github.com",
            "name": "Zoo Sky",
            "username": "zoosky"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "03796bf7e155be9becd94ae16b0362953822a510",
          "message": "chore(deps): adopt noyalib 0.0.24; re-measure the sole-entry delegation (f018) (#74)\n\n0.0.24 carries one functional change, and it is yqr's report: remove()\nnow takes a sole entry's head comment (noyalib#280, filed by yqr with the\nmechanism diagnosed; the patch is the maintainer's). The pin moves, the\nsuite is green untouched, and the lockfile loses a crate -- noyalib was\nthe last holder of hashbrown 0.15.5.\n\nThe fix is verified against the published crate rather than taken from\nthe release notes: probed on all four shapes f016 §4.4 measured, upstream\nnow matches delete_entry exactly, blank-detached exclusion included.\n\nThat removes the reason f016 §5 gave for keeping sole-entry delete in\nyqr's own code, so the delegation was re-run rather than assumed. 242 of\n244 lib tests pass under it. The two failures are one shape: the sole\nitem of a block sequence written at its key's own column, where upstream\nwrites\n\n    on:\n    []\n\nand yqr writes the empty collection one level deeper. PyYAML and Ruby's\nPsych both reject the first and accept the second, so delegation would\nwrite a file the ecosystem cannot read -- at exit 0, past upstream's\nguard, past yqr's re-parse guard (it re-parses with noyalib), and past\nyqr validate --strict.\n\nSo the class stays in delete_entry, on a new and sharper finding rather\nthan on the retired one, and the finding is filed as b014. Its live half\nis the validator: yqr's own strict mode calls that document clean,\nbecause validate walks noyalib's green tree and inherits the parser's\nleniency. That is b011 seen from the other side.",
          "timestamp": "2026-08-19T06:50:30+02:00",
          "tree_id": "dec6c4012764c9a3f9567d94890b05ec88f41a6b",
          "url": "https://github.com/zoosky/yqr/commit/03796bf7e155be9becd94ae16b0362953822a510"
        },
        "date": 1787115111836,
        "tool": "cargo",
        "benches": [
          {
            "name": "parse/nested_path",
            "value": 520,
            "range": "± 15",
            "unit": "ns/iter"
          },
          {
            "name": "eval_str/field_access",
            "value": 5253,
            "range": "± 24",
            "unit": "ns/iter"
          },
          {
            "name": "eval_str/iterate_100",
            "value": 250593,
            "range": "± 2161",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "127824+zoosky@users.noreply.github.com",
            "name": "Zoo Sky",
            "username": "zoosky"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "fa7f568f15555a712a418c37e7cccb723ce07e87",
          "message": "fix(validate): report a block value not indented past its key (b014 §3.2) (#75)",
          "timestamp": "2026-08-19T07:04:58+02:00",
          "tree_id": "58ad87d488805182343dd7cecf0586a86e45d0a5",
          "url": "https://github.com/zoosky/yqr/commit/fa7f568f15555a712a418c37e7cccb723ce07e87"
        },
        "date": 1787115975837,
        "tool": "cargo",
        "benches": [
          {
            "name": "parse/nested_path",
            "value": 417,
            "range": "± 16",
            "unit": "ns/iter"
          },
          {
            "name": "eval_str/field_access",
            "value": 4100,
            "range": "± 173",
            "unit": "ns/iter"
          },
          {
            "name": "eval_str/iterate_100",
            "value": 213808,
            "range": "± 8795",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "127824+zoosky@users.noreply.github.com",
            "name": "Zoo Sky",
            "username": "zoosky"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "24f7a03aba115eec235b58e8b413d643516770db",
          "message": "chore: release v0.6.0 (#79)",
          "timestamp": "2026-08-20T08:36:50+02:00",
          "tree_id": "30b363ff8e763ade1edbf672835373918647a929",
          "url": "https://github.com/zoosky/yqr/commit/24f7a03aba115eec235b58e8b413d643516770db"
        },
        "date": 1787207889969,
        "tool": "cargo",
        "benches": [
          {
            "name": "parse/nested_path",
            "value": 555,
            "range": "± 12",
            "unit": "ns/iter"
          },
          {
            "name": "eval_str/field_access",
            "value": 5174,
            "range": "± 21",
            "unit": "ns/iter"
          },
          {
            "name": "eval_str/iterate_100",
            "value": 256322,
            "range": "± 1356",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "127824+zoosky@users.noreply.github.com",
            "name": "Zoo Sky",
            "username": "zoosky"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "21e91118dfd4259c7d11cd87227b19aed0335a20",
          "message": "fix(release): keep the website out of the published crate (m004 s6) (#80)\n\nexclude in Cargo.toml is a denylist, so a new top-level directory ships by\ndefault. The Accent site landed after 0.5.1, making 0.6.0 the first release\nto carry it: 84 files and 340 KB, 40% of the package. The agent guide went\ntoo, since exclude names AGENT.md and not the CLAUDE.md symlink to it.\n\nAdd docs/ and CLAUDE.md to exclude, and gate it in local-ci.sh: ci.yml\nfilters on Rust-relevant paths, so the change that trips this is exactly the\none CI is configured to skip. local-ci.sh already sits on the release path\n(m001 s3), so the gate runs before every tag.\n\nAlso bumps softwareVersion in the site JSON-LD to 0.6.0, missed in the\nrelease, and adds that step to AGENT.md's release summary -- it was in\nm001 s3 but not in the summary that gets read.",
          "timestamp": "2026-08-20T13:23:41+02:00",
          "tree_id": "7cbb267255c30a940b0bb47fec7dee7a8a8cbfa7",
          "url": "https://github.com/zoosky/yqr/commit/21e91118dfd4259c7d11cd87227b19aed0335a20"
        },
        "date": 1787225094086,
        "tool": "cargo",
        "benches": [
          {
            "name": "parse/nested_path",
            "value": 349,
            "range": "± 13",
            "unit": "ns/iter"
          },
          {
            "name": "eval_str/field_access",
            "value": 3134,
            "range": "± 170",
            "unit": "ns/iter"
          },
          {
            "name": "eval_str/iterate_100",
            "value": 161056,
            "range": "± 7004",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "127824+zoosky@users.noreply.github.com",
            "name": "Zoo Sky",
            "username": "zoosky"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "f16be0c9d4b86010607c332ca48bf6a5544425e4",
          "message": "chore(deps): adopt noyalib 0.0.25; close b011, b012, b013, b014 (f019) (#81)\n\nnoyalib 0.0.25 carries all four of yqr's then-open engine bugs, filed\nupstream on 2026-08-19 and released the next morning as noyalib#287. Three\nare yqr's own commits, cherry-picked with authorship intact; the fourth is\nb013, the one filed deliberately without a patch because the dominance\nheuristic has a public API attached and what it counts was the maintainer's\ncall. The second of the two options the issue offered was taken: the quote\nvote is now scored at the edit site.\n\nEach fix is verified against the published crate on the reproduction its bug\nstates, not from the release notes (f019 §3). b014's writer half is not\nreachable from yqr, so it is measured by calling Document::remove directly,\nwith the BOM, CRLF, head-comment and nested variants, and the output checked\nagainst PyYAML and Psych.\n\nThe two m003 write-tier cases that pinned b012 and b013 as-they-behaved are\nflipped, and the three bugs that had no yqr-side test gain one: a wrapped-flow\nfidelity case, and five CLI tests covering the wrapped-flow read and edit, the\nstill-refused under-indented content, the dotted-key insert, and the quote\nstyle in all three positions.\n\nf019 §4 discharges what f018 §5 deferred to this release: the sole-entry\ndelegation revisit comes back zero divergence -- 382 tests, both f018 §4.1\nfailures gone -- and the class stays in delete_entry anyway, for the first\ntime on the standing f007 §6 argument alone. All four divergences to date were\nfound by having a second implementation to disagree, so deleting one ends that\nexactly when the disagreements stop.\n\nVerifying b011 walked the write verbs over the shape it unblocked and found\nb015: deleting a member of a wrapped flow collection leaves the removed\nmember's indentation behind as a whitespace-only line. Upstream's, through the\nflow class yqr does delegate. Filed as a spec, not yet upstream.",
          "timestamp": "2026-08-20T16:14:50+02:00",
          "tree_id": "6de07e0d629c0082b5611ebafce26828303a0a39",
          "url": "https://github.com/zoosky/yqr/commit/f16be0c9d4b86010607c332ca48bf6a5544425e4"
        },
        "date": 1787235376028,
        "tool": "cargo",
        "benches": [
          {
            "name": "parse/nested_path",
            "value": 496,
            "range": "± 8",
            "unit": "ns/iter"
          },
          {
            "name": "eval_str/field_access",
            "value": 5100,
            "range": "± 153",
            "unit": "ns/iter"
          },
          {
            "name": "eval_str/iterate_100",
            "value": 255882,
            "range": "± 3365",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "127824+zoosky@users.noreply.github.com",
            "name": "Zoo Sky",
            "username": "zoosky"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "b2caec93a2738bcc7c5ebfcf2bcb047d57cea7e0",
          "message": "feat(query): to_entries — enumerate a mapping without losing the keys (f017) (#83)\n\n* feat(query): to_entries — enumerate a mapping without losing the keys (f017)\n\nIterating a mapping yields its values, so on the most ordinary YAML layout\nthere is -- a mapping of named things -- yqr could produce the data and not\nsay what it was about. r003 records an agent hitting exactly that on a real\nfile and leaving for a Python script. key(...) closed half of it after the\nfact; this closes the other half.\n\nThe gate that kept to_entries queued behind M1 was imaginary, and f017 §3\nsaid so: jq's version returns objects, so the assumption was that yqr needed\nobject-construction syntax first. Syntax is what M1 owes a *user*; a builtin\nbuilds a Value in Rust, and the renderer already emits any Value.\n\nAst::Builtin is a third recognition rule beside f007's selectors and reorder\nverbs, and the only one costing no parenthesis: a builtin is an identifier\nwhere a path was expected, and no yqr path can begin with one. So the word is\nnot reserved -- .to_entries still reads a field, pinned three ways. The one\nnon-additive grammar change is that the chain following a path now follows a\nbuiltin too, so to_entries[] and to_entries[].key parse.\n\nPairs come out in the file's order, never sorted, pinned against keys that no\nsort in either direction produces. jq sorts object keys; here the difference\nis load-bearing, because the alignment r003 §5 records as a property is what\nthe builtin exists to make internal.\n\nThe output is computed, so it carries no provenance and renders through the\ntyped emitter (a001 §4's existing None arm). For the same reason every write\nform is refused at parse via Ast::builtin(), at all three mutation sites.\n\nf017 §10 asked whether key(...) and to_entries should stay two ways to\nenumerate. Settled in §11.1 and taught in the new guide page: key(...) is what\nyour file says -- the token, quotes included -- and to_entries is what it\nmeans, the decoded string. -r collapses the difference, because asking for raw\noutput is asking for the value rather than the spelling.\n\nFiled b016 on the way: the emitter writes a trailing space after `key:` when a\nblock collection is reached through a sequence item, which is most to_entries\npairs. Pre-existing and reachable via --normalize long before this. Carried\nvisibly rather than worked around -- a blanket line-strip in render() was\nmeasured to turn \"a  \\nb\" into \"a\\nb\", and silently altering a string is worse\nthan a cosmetic space. Pinned in tests/cli.rs and stated in the guide.\n\n* fix(query): refuse a builtin at the reorder verbs too, the fourth write site\n\nf017 §6 names three places a builtin must not appear -- `=`, `+=` and\n`del(...)` -- and the first implementation guarded exactly those. `swap` and\n`move` are a fourth, found by code review.\n\nThe failure mode is what makes it worth a commit of its own. It was not a\nmissing error but a *success*: `swap(.m | to_entries; 0; 1)` printed the\ndocument unchanged and exited 0, and with -i left the file alone and said\nnothing. The write driver is specified to leave an absent path alone at exit\n0; a builtin path resolves to nothing and was read as absent. Absent and\nunwritable are different, and only one of them deserves silence.\n\nThe other three sites could not hide it, because each reaches a resolver that\nerrors -- which is why this was the one to miss. Ast::builtin()'s doc comment\nnow names all four and says why the reorder site is the dangerous one, so the\nnext mutation form inherits the warning instead of the bug.\n\nAlso from the same review, two doc comments that had drifted from the code:\n\n- Ast::builtin() claimed every mutation site asked it, which was false while\n  the reorder verbs did not.\n- to_entries' comment claimed a non-string key is carried through as itself,\n  so `1: one` pairs as `key: 1`. The parse boundary makes every key a String\n  (b002 §2.7) -- the unit test asserts it and §11.3 says so. The comment was\n  written from the assumption the test then disproved, and only the test got\n  corrected. A reader of cargo doc would have written a consumer expecting an\n  unquoted number.",
          "timestamp": "2026-08-20T19:33:39+02:00",
          "tree_id": "4e8ebe7d54a72db14b1dbfb8ebe8ad774bb68fd3",
          "url": "https://github.com/zoosky/yqr/commit/b2caec93a2738bcc7c5ebfcf2bcb047d57cea7e0"
        },
        "date": 1787247305395,
        "tool": "cargo",
        "benches": [
          {
            "name": "parse/nested_path",
            "value": 514,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "eval_str/field_access",
            "value": 5113,
            "range": "± 26",
            "unit": "ns/iter"
          },
          {
            "name": "eval_str/iterate_100",
            "value": 259032,
            "range": "± 11101",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "127824+zoosky@users.noreply.github.com",
            "name": "Zoo Sky",
            "username": "zoosky"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "abaa8005a2d037d2f2342169be77982863c7fbc9",
          "message": "chore(deps): adopt noyalib 0.0.26; close b015 (f020) (#86)\n\n0.0.26 carries one functional change: yqr's noyalib#296, a flow member alone\non its line takes the line with it. Verified against the published crate on\nb015's own reproduction -- first member, last member, flow mapping -- with the\noutputs loaded back under PyYAML and Psych, and all four controls checked\nbyte-identical to 0.0.25 (single line, opening indicator, closing indicator,\ncomment on the line).\n\nThe more interesting half is what the release does *not* carry. b016 is filed\nand fixed upstream (noyalib#297 / #298, green) but unmerged, so the pin in\ntests/cli.rs and the guide's trailing-space note both stay. f020 §5 says so\nexplicitly rather than letting it read as an oversight: a bug pinned as it\nbehaves is what tells the next bump whether the bump changed it, which is the\njob m003 asks of a pin.\n\nAlso lands the regression test b015 §5 deliberately deferred until a fix\nexisted -- pinning a whitespace-only line as expected output would have\ninvited a future reader to preserve it. Both halves go in, and the controls\nare the more valuable one: the positive test would pass on a fix that stripped\nwhitespace indiscriminately, and only the controls distinguish the rule that\nwas implemented from the easier one.",
          "timestamp": "2026-08-20T22:29:06+02:00",
          "tree_id": "8430704b2032a79ed5078c3362881bf0458f73aa",
          "url": "https://github.com/zoosky/yqr/commit/abaa8005a2d037d2f2342169be77982863c7fbc9"
        },
        "date": 1787257829439,
        "tool": "cargo",
        "benches": [
          {
            "name": "parse/nested_path",
            "value": 307,
            "range": "± 8",
            "unit": "ns/iter"
          },
          {
            "name": "eval_str/field_access",
            "value": 3096,
            "range": "± 82",
            "unit": "ns/iter"
          },
          {
            "name": "eval_str/iterate_100",
            "value": 162513,
            "range": "± 1113",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "127824+zoosky@users.noreply.github.com",
            "name": "Zoo Sky",
            "username": "zoosky"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "555bc8ce9d46d700cc1e1ac4661ef6f62f818022",
          "message": "chore(deps): adopt noyalib 0.0.27; close b016 (f023) (#93)\n\n0.0.27 carries yqr's noyalib#298, which closes b016 -- and with it every bug\nyqr has filed against this engine is fixed in a published release: b011-b014\nin 0.0.25, b015 in 0.0.26, b016 in 0.0.27. Six bugs, three releases, four\ndays, five of the six fixed by yqr's own commits upstream.\n\nBoth faces verified against the published crate. The dangling indicator, which\nf017's output made routine, and the empty block-scalar line, reachable through\n--normalize on any document with one. The controls hold: a pair whose value is\nan inline scalar or an empty collection is byte-identical to 0.0.26, which is\nthe line the fix had to draw.\n\nThe release also carries two loader changes that are not yqr's -- aliases\nresolving on the streaming replay branch, and only a plain << counting as a\nmerge key. Both land in territory yqr tests, so they are verified rather than\nassumed harmless for coming from elsewhere: merge-and-alias documents still\nround-trip byte-exact, inherited and own keys still resolve, and the corpus\ncase asserting a merge-produced key owns no token in the file still passes.\n\nThe feature's own lesson is about the pin. f017 recorded b016 as it behaved\nrather than working around it, on the m003 rule, and this bump came back with\nexactly one failing test -- the pin saying the bump had changed something.\nWithout it the fix would have landed silently and the guide would still carry\na paragraph apologising for a wart that no longer exists.\n\nThat test is now flipped and renamed to what it asserts, joined by the\nblock-scalar face and by the control the fix turned on: whitespace a string\nowns survives, which is why the fix keys on what the string holds rather than\non how the emitted line looks.",
          "timestamp": "2026-08-21T23:48:29+02:00",
          "tree_id": "eb7c1a58f1162396f762cdb9e02b9fb46fa19620",
          "url": "https://github.com/zoosky/yqr/commit/555bc8ce9d46d700cc1e1ac4661ef6f62f818022"
        },
        "date": 1787348999486,
        "tool": "cargo",
        "benches": [
          {
            "name": "parse/nested_path",
            "value": 505,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "eval_str/field_access",
            "value": 5589,
            "range": "± 52",
            "unit": "ns/iter"
          },
          {
            "name": "eval_str/iterate_100",
            "value": 260145,
            "range": "± 2333",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "127824+zoosky@users.noreply.github.com",
            "name": "Zoo Sky",
            "username": "zoosky"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "d79823bf100fe0282f7de0739630b2bef5e34f9a",
          "message": "feat(write): computed updates with `|=`, and arithmetic (f008) (#95)\n\n* feat(write): computed updates with `|=`, and arithmetic (f008)\n\nf008 sat as a stub gated on \"the expression evaluator\", which sounded like all\nof M2. Measured, it split in two, and only half was real.\n\nThe operator needed nothing new. resolve_rhs already evaluates an Ast against a\nValue and returns exactly one result; `=` evaluates against the document, `|=`\nagainst the node at the target path. That is the whole difference. This is the\nf017 pattern a second time -- a feature queued behind machinery it needed only\npart of -- so the lesson is now twice-confirmed: measure the gate.\n\nOnly the arithmetic was genuinely missing. `+ - * / %` with jq's precedence\nand parentheses, in any filter rather than only on the right of `|=`, because\nthe evaluator is shared.\n\nNumbers keep their type, which a001 §6 ratified two months before anything\nneeded it. Int op Int stays Int while exact; division becomes a float only\nwhen genuinely fractional. Overflow is an error rather than a promotion --\npromoting is exactly the precision loss the rule exists to prevent, so it\ncannot be the overflow strategy.\n\nThe `-` ambiguity is resolved in the lexer by adjacency: glued to a digit it\nopens a literal, followed by anything else it is the operator. So `.[-1]` and\n`. - 1` both mean what they look like, and `.a -1` is two terms and a parse\nerror -- jq's corner, resolved jq's way. Pinned at both the lexer and CLI\nlevels, since a regression would silently change what `.[-1]` means.\n\nTwo things building it found, both recorded in f008 §7.\n\nThe first acceptance test found a fidelity bug: `.n |= .` on `n: 0640` emitted\n`640`, because the typed model cannot carry the spelling and re-emitting the\nsame value canonicalises it -- on the exact scalar the fidelity guide leads\nwith. `|=` guards it by skipping a write whose computed value equals the\ncurrent one, so the identity update is byte-exact by construction. `=` has the\nsame hazard and is filed as b018 rather than fixed here: widening it means\nchanging a shipped operator's write path, which does not belong in a feature\nabout `|=`. An acceptance criterion that says \"byte-identical\" finds things\none that says \"works\" does not.\n\nAnd two claims in the spec were written from the shape of the code rather than\nfrom running it -- \"every filter yqr has works as a `|=` right-hand side\"\nwas false, since set_value writes scalar leaves. Corrected in place, with the\nnarrower and truer statement: `|=` works wherever `=` works. Same failure mode\na code review caught in a003 the day before; the measurement discipline this\nproject applies to upstream claims has to apply to its own.\n\n* fix(f008): a panic, a silent no-op at every mutation site, and a misleading message\n\nAll three found by code review, all three introduced by f008, and none caught\nby its own acceptance criteria -- which tested what the feature was for, while\neach of these is something it incidentally made reachable.\n\nint_arithmetic's exactness pre-check used a bare `%`, and i64::MIN % -1\noverflows, so `.n / -1` on i64::MIN aborted the process at exit 101 instead of\nreporting the overflow the next line would have caught. It reproduced in\nrelease as well as debug. Fixed with checked_rem and pinned at both eval and\nCLI levels, the CLI test asserting the output does not contain \"panicked\". The\nmodule doc already said overflow is an error rather than a promotion; the test\nfor it covered only `+`.\n\nAdding literals and arithmetic quietly widened what parse_target accepts, and\nthe guard only knew about builtins. So `.a + 1 = 5`, `1 |= (. + 1)`,\n`del(.a + 1)` and `swap(.a + 1; 0; 1)` all exited 0 having done nothing.\n\nThe mechanism deserves stating because it is not intuitive: a computed filter\nresolves to no path, the write driver reads \"no path\" as absent in this\ndocument, and an absent path is specified to be a silent skip -- so a missing\ncheck produces success, not an error. Third appearance of that shape after\nf017 §11.5's reorder verbs, so the guard is no longer builtin-shaped:\nAst::builtin() becomes Ast::unwritable(), covering builtins, literals and\narithmetic, with a doc comment that explains the exit-0 mechanism rather than\njust telling the next person to call it. Ten filters pinned across all six\nmutation sites, because the failure mode is invisible in the output.\n\nAnd generalising resolve_rhs's arity check into eval_single carried its\nwording along, so `.xs[] + 1` -- no assignment anywhere -- reported \"right-hand\nfilter selected 2 values; a write needs exactly one\". eval_single now takes\nwhat it is being called for and says \"the left side of '+'\".",
          "timestamp": "2026-08-22T08:06:09+02:00",
          "tree_id": "bcc63f8363eac2d5bd3c4ef3425172248cbb9cd5",
          "url": "https://github.com/zoosky/yqr/commit/d79823bf100fe0282f7de0739630b2bef5e34f9a"
        },
        "date": 1787378845821,
        "tool": "cargo",
        "benches": [
          {
            "name": "parse/nested_path",
            "value": 565,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "eval_str/field_access",
            "value": 5658,
            "range": "± 27",
            "unit": "ns/iter"
          },
          {
            "name": "eval_str/iterate_100",
            "value": 258689,
            "range": "± 1909",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "127824+zoosky@users.noreply.github.com",
            "name": "Zoo Sky",
            "username": "zoosky"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "e380dd6e2afa9aa4cdbcade33590e19bcf9dab26",
          "message": "fix(write): an assignment that changes nothing must not re-spell it, or swallow a refusal (b018, b019) (#96)\n\n* fix(write): an assignment that changes nothing must not re-spell it (b018)\n\n`.n = .n` on `n: 0640` wrote `n: 640`, and a `1.10` version pin came back\n`1.1`. set_value re-emits a scalar from the typed model, which cannot carry a\nnumber's spelling -- so an edit that changed nothing still rewrote the line,\non the two examples the fidelity guide leads with and against a001 §1's own\nsentence: yqr never rewrites bytes it did not change.\n\nThe comparison is the typed model's, and that is why it works rather than a\nlimitation to work around. The model cannot tell 0640 from 640, so\nequal-by-value is exactly the set of cases where re-emitting would lose a\nspelling; where the model can tell two values apart they are not equal and the\nwrite proceeds. A skip stays a success -- a no-op, not a refusal.\n\nThe actual fix is that the rule is now in one place. f008 guarded `|=` inline\nand left `=` unguarded: two operators, one rule, one copy each, and the copy\nthat did not exist was the bug. Both now go through\nset_value_unless_unchanged, reached by their different resolvers. That is the\nsame argument yqr made against accentcms in b190 §1 and §5 the day before, so\nit is worth saying that the project produced an instance of it while filing\none.\n\nAssignTarget::Existing carries { path, current } instead of a bare Path,\nbecause the guard needs to know what is there. \"This node exists\" was less\nthan the resolver already knew.\n\nOne behaviour change outside the bug's statement, found by an existing test\nrather than a new one, and pinned on both sides. `.[\"a.b\"] = 1` where a.b is\nalready 1 now succeeds instead of reporting the f007 §6 addressing limit: the\nguard runs before the writer, so no write was attempted and no limitation was\nreached. The refusal still fires the moment the value differs, and\nunaddressable_key_is_reported now asks for a different value so it really\ngets there.\n\nFive tests hold the fix -- four at the CLI level across five spellings (0640,\n1.10, a quoted \"30\", i64::MAX, 1.0) and one unit test -- and all five fail\nwith the guard removed. Plus a corpus case for the shape the existing\nidempotent-write case could not catch: `.replicaCount = 2` stayed byte-exact\neven while the guard was missing, because 2 is already canonical.\n\n* fix(write): the no-op guard must not swallow a refusal, and must cover comments (b019)\n\nReview of the b018 fix turned up five things. Two are behaviour.\n\nThe guard skipped the write when the new value matched the old, and it ran\nbefore the writer, so every refusal that does not depend on the value written\nbecame a silent exit 0: `.b = 2` over `b: *x` refuses, `.b = 1` returned 0 with\nthe alias still in place and nothing said. b018 §7.2 had already recorded one\nrefusal the guard was allowed to skip, which is what made this look intended.\nThe line is now stated: the guard may skip past yqr's own expressive limits,\nwhere the document already holds what was asked for, but not past a property of\nthe document, where writing would have done real work.\n\n`value_is_borrowed` establishes that from the public span API -- a key-\nterminated path with no key span, or a value span ahead of its own key. A\nborrowed site falls through to the writer, so the diagnostic stays upstream's\nrather than becoming a second copy to drift. A cloned-document probe was\nmeasured and rejected: it refuses `.a = 1` on `a: &x 1`, a genuine b018 no-op.\n\nSecond, the rule stopped at values, so `line_comment(.a) = \"tight\"` over\n`a: 1 #tight` respaced a line that had not changed -- a001 §1 again.\n\nThe other three are the review's own findings on the b018 change: a doc comment\nsplit by an insert anchored on the wrong line; a corpus case that pinned\nnothing, because `containerPort: 9090` is already canonical; and a test count\nin the spec that did not match the diff.\n\n- APP_CONFIG gains `file_mode: 0640`, FIDELITY_RICH a tight inline comment;\n  neither corpus tier had a spelling that could catch a needless re-emit.\n- Six CLI tests, one unit test on the predicate, four corpus cases, each\n  verified to fail with its guard removed.\n- b020 filed: the merge-key refusal says `path not found` for a path yqr just\n  read. Pre-existing, and left alone here for the reason the spec gives.",
          "timestamp": "2026-08-22T16:11:51+02:00",
          "tree_id": "ba22c4f368d22ffe6fc640309e915765bd64f8bc",
          "url": "https://github.com/zoosky/yqr/commit/e380dd6e2afa9aa4cdbcade33590e19bcf9dab26"
        },
        "date": 1787408001323,
        "tool": "cargo",
        "benches": [
          {
            "name": "parse/nested_path",
            "value": 583,
            "range": "± 9",
            "unit": "ns/iter"
          },
          {
            "name": "eval_str/field_access",
            "value": 5619,
            "range": "± 50",
            "unit": "ns/iter"
          },
          {
            "name": "eval_str/iterate_100",
            "value": 257695,
            "range": "± 5045",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "127824+zoosky@users.noreply.github.com",
            "name": "Zoo Sky",
            "username": "zoosky"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "ec47d28f831286192174a7c45e3773e56f30c7f6",
          "message": "fix(write): a merged-in key is refused by what is actually wrong (b020) (#97)\n\n* fix(write): a merged-in key is refused by what is actually wrong (b020)\n\n`yqr '.c.k'` printed `1`; `yqr '.c.k = 9'` on the same file answered \"YAML\nparse error: path not found: c.k\". The refusal is right -- `c` has no `k` of\nits own, only a `<<` that pulls one in -- but the reason denies a path the\nread tier had just resolved, calls a successful parse a parse error, and\noffers no next step.\n\nb020 §4 preferred fixing it upstream and asked for a measurement first. The\nmeasurement moved the decision both ways at once.\n\nUpstream cannot re-word it: `resolve_span`, the single resolver behind\n`span_at` and `write_span`, returns a bare `None` for a merge-produced key --\nthe same answer as for a key that is not there -- so that route needs a third\noutcome in the resolver, not a better sentence. But upstream *does* word it\ncorrectly in `rename_key`, so its own two mutators answer the same question\nabout the same bytes two ways. That is the b012 shape and still worth filing;\nyqr's message is worded from that sentence rather than invented.\n\nAnd §4's two-voices objection was to a wider fix than the one needed.\n`value_is_borrowed` rests on two independent facts, and they partition by what\nis wrong rather than by whether yqr managed to notice: the key one (`key_span`\nis None on a key-terminated path) is exact and complete, so taking the message\nover for that arm alone gives each fact one voice. The alias arm still falls\nthrough to upstream's wording, which was already accurate. `Borrowed` is an\nenum rather than a bool to keep the arms apart, with a unit test on both.\n\n- Verified as a message change and nothing else: 96 old-vs-new comparisons\n  across seven documents, both operators, matching and differing values --\n  zero differences in exit code or stdout, 16 in the message, all merged-key.\n- Four CLI tests, one unit test, one corpus case; the two message tests fail\n  without the fix.\n- The fidelity guide now quotes the refusal it had to paraphrase in b019.\n- b021 filed: an implicit null gets the same false reason from a different\n  cause, and there the refusal itself is the questionable half -- `a: 1` is an\n  ordinary edit. b020's check deliberately does not reach it, pinned by test.\n\n* fix(write): close the sequence-item gap, and name only a remedy that works\n\nFour review findings on the b020 commit.\n\nThe refusal message offered \"add an explicit `k` entry here to override it\".\nMeasured, that remedy is unreachable: writing the override *is* this check,\nand inserting some other key is refused too unless the mapping already owns an\nentry to anchor against -- on `c: *m` with \"insert_entry_value: `c` is inside\nthe value anchored by `&m`\", on a merge-only mapping with \"no entry of the\nmapping at `c` has source bytes of its own to anchor\". Both leak upstream API\nnames into user-facing output, which is what b020 intercepted set_value to\navoid. The message names the anchor route only, and a test asserts that route\nworks rather than that the sentence exists. Creating the override is f025.\n\nb019 recorded an alias-valued *sequence item* as a known gap, on the grounds\nthat the residue was a silent skip and so the status quo. The review called it\nwhat it is: a live false success, where `.b[0] = 2` exits 5 and `.b[0] = 1`\nexits 0 with the alias untouched -- the write succeeding exactly where it\nwould have been refused.\n\nThe framing that kept it open was too narrow. Both borrowed rules ask one\nquestion -- do the resolved bytes start before the earliest point this node's\nown bytes could? -- and only the floor differs: a key for a mapping entry, the\nend of the item ahead of it for a sequence item. That is not the \"nearest\nancestor key\" guess b019 rejected; it is the item's own container, so an\nanchor outside the sequence and one in an earlier sibling fall to the same\ncomparison, and it cannot false-positive because an item's bytes never precede\nits neighbour's. An item of a sequence that is itself borrowed clears its\nfloor honestly, so `value_is_borrowed` walks the ancestors for it.\n\n- 246 old-vs-new comparisons across thirteen documents, both operators, three\n  values: 10 differences, all of them an alias-valued sequence item at the\n  matching value going 0 -> 5. Nothing else moved.\n- Three CLI tests and four unit cases, covering the four alias shapes and the\n  own-item boundary, including an anchored own item that must stay a no-op.\n- b020 spec sections ran 1,2,3,4,6,5; reordered.\n- The guide hard-wrapped a single-line refusal across four lines, so it\n  matched neither the terminal nor a grep. Unwrapped.",
          "timestamp": "2026-08-23T07:39:22+02:00",
          "tree_id": "108be5ff5b132551181c658fde9fd43bfc618751",
          "url": "https://github.com/zoosky/yqr/commit/ec47d28f831286192174a7c45e3773e56f30c7f6"
        },
        "date": 1787463631458,
        "tool": "cargo",
        "benches": [
          {
            "name": "parse/nested_path",
            "value": 357,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "eval_str/field_access",
            "value": 3417,
            "range": "± 229",
            "unit": "ns/iter"
          },
          {
            "name": "eval_str/iterate_100",
            "value": 160142,
            "range": "± 1506",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "127824+zoosky@users.noreply.github.com",
            "name": "Zoo Sky",
            "username": "zoosky"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "bf703183954204133cde04168b6c9d0b7492d724",
          "message": "chore: release v0.7.0 (#100)\n\nThree language features and ten fixes, 20 commits since v0.6.0.\n\n`|=` and arithmetic close the gap the Kubernetes guide named by name -- a\nfilter could say what a value should become, but not what it should become\nrelative to what it was. `to_entries` is the third addition.\n\nMinor rather than patch on two counts. The public library exports in\n`src/lib.rs` are unchanged, but the CLI's observable behaviour is not: an\nassignment to an alias or a merged-in entry now exits 5 where a *matching*\nvalue used to exit 0. That is b019's fix, and it is a bug fix with a\nscript-visible edge, so it moves out of Fixed and into its own Breaking\nsection rather than hiding among ten other entries where nobody scanning for\nbreakage would look. The old behaviour was yqr declining an edit and reporting\nsuccess, so a pipeline that starts failing here was already broken; it just\nhad no way to know.\n\nFive of the fixes arrive through the YAML engine -- b011 through b015, every\none a defect yqr filed upstream and most fixed by yqr's own commits there.\n\nVersion bumped in Cargo.toml, Cargo.lock (via cargo check), and the JSON-LD\n`softwareVersion` in the site template, which m001 §3 lists and which is easy\nto miss because nothing fails without it.\n\nVerified: local-ci.sh green, the site builds under --strict-links and renders\nsoftwareVersion 0.7.0, `yqr --version` reports 0.7.0, and `cargo package\n--list` names zero dev-only paths -- the guard added after 0.6.0 shipped the\nentire website.\n\nTagging, the GitHub release and `cargo publish` are separate steps after this\nmerges. m004 §6.1's last acceptance item needs the published artifact and\nstays unchecked until then.",
          "timestamp": "2026-08-23T19:27:40+02:00",
          "tree_id": "67b4d14faa47a695ae0f199569b6af5db98076b4",
          "url": "https://github.com/zoosky/yqr/commit/bf703183954204133cde04168b6c9d0b7492d724"
        },
        "date": 1787506143898,
        "tool": "cargo",
        "benches": [
          {
            "name": "parse/nested_path",
            "value": 577,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "eval_str/field_access",
            "value": 5598,
            "range": "± 148",
            "unit": "ns/iter"
          },
          {
            "name": "eval_str/iterate_100",
            "value": 258188,
            "range": "± 1182",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "127824+zoosky@users.noreply.github.com",
            "name": "Zoo Sky",
            "username": "zoosky"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "ebc41188c969fe5fd273591bad233dd8d2f60d9a",
          "message": "fix(build): name the commit in --version when installed from crates.io (b023) (#101)\n\nEvery yqr installed from crates.io reported an empty commit:\n\n    $ cargo install yqr --version 0.7.0\n    $ yqr --version\n    yqr 0.7.0 (, built 2026-08-23 17:42:56 UTC)\n\n`build.rs` asked git and never checked whether git succeeded. Outside a\ncheckout `git rev-parse --short HEAD` exits 128 with its complaint on stderr\nand an empty stdout, so `output()` is `Ok`, `String::from_utf8(vec![])` is\n`Ok(\"\")`, and the closure returns the empty string. The `\"unknown\"` fallback\nneeds `map_or_else`'s None arm, which wants the git binary missing outright --\nso the one case it was written for is the one case it did not catch.\n\n`\"unknown\"` was the wrong target anyway. Cargo writes the commit into\n`.cargo_vcs_info.json` when it packages a crate, and the copy in the published\n0.7.0 tarball reads bf703183..., which is exactly the commit the tag was cut\nfrom. The answer was on disk the whole time.\n\nTwo routes now, tried in order, because a crate is built in two places: git in\na checkout, gated on `status.success()` and a non-empty result; the packaged\nmanifest otherwise, scanned rather than parsed, since it is Cargo's own file\nand a JSON dependency for one field would be paid for by every downstream\nbuild. Truncated to 7 characters so the two are indistinguishable in output.\n`\"unknown\"` stays for a tree that is neither, and is now reachable.\n\nVerified by building three ways -- checkout, unpacked 0.7.0 tarball, and that\ntarball with the manifest deleted -- which report bf70318, bf70318, unknown.\nThe middle one is the bug, and it now agrees with the first.\n\nFound by smoke-testing the published binary instead of a local build, which is\nthe only way it could have been found: `cargo run -- --version` in the repo was\nalways correct.\n\nAlso ticks m004 §6.1's last acceptance item, which needed the real artefact:\nthe published .crate is 38 files and 164 KB with no dev-only path, against\n0.6.0's 493 KB. That download is what surfaced b023.\n\nThe identical construct is in accentcms's build.rs, unexercised only because\nit is not published. b023 §6 records it; worth porting before its first\nrelease rather than after, since the defect only shows in the artefact\nstrangers install.",
          "timestamp": "2026-08-23T19:58:41+02:00",
          "tree_id": "7fcbb36e65ac6e5548e69108deb18f7dbe8efbd6",
          "url": "https://github.com/zoosky/yqr/commit/ebc41188c969fe5fd273591bad233dd8d2f60d9a"
        },
        "date": 1787508002043,
        "tool": "cargo",
        "benches": [
          {
            "name": "parse/nested_path",
            "value": 576,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "eval_str/field_access",
            "value": 5640,
            "range": "± 43",
            "unit": "ns/iter"
          },
          {
            "name": "eval_str/iterate_100",
            "value": 255371,
            "range": "± 2046",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "127824+zoosky@users.noreply.github.com",
            "name": "Zoo Sky",
            "username": "zoosky"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "e16d6a6eb2a61ce35f561b161aaa9064f514fe64",
          "message": "fix(deps): noyalib 0.0.28 closes b021 and b022, the last two open bugs (#102)\n\nBoth were reported by yqr the day before the release, and one was patched\nby yqr upstream. Neither needed a change here beyond the pin.\n\nb021 -- a key with a blank value is an implicit null, and writing one was\nrefused with \"path not found\" for a path the same command could print.\nnoyalib's resolve_span discarded the zero-width leaf that marks it, so\nevery write path read \"no bytes\" as \"no node\". The leaf keeps the position\nof the indicator it followed now, which is where a value goes: `a:` becomes\n`a: 1`, an empty `-` item fills the same way, and the value lands before a\ntrailing comment rather than after it.\n\nb022 -- a `:` at end of input was not read as a value indicator, so `a:`\nand `a:\\n`, the same document one byte apart, loaded as a string and as a\nmapping. `validate` reported Y001 on valid YAML, which is the face that\nmattered; the read faces were a wrong value and a parse failure. Never a\nfidelity defect, and never worked around here, so the fix is the pin alone.\n\nPinned by nine tests: three CLI writes for b021, three CLI reads plus the\nvalidate face and the byte-exact identity for b022, and a corpus document\nwhose last value is blank and which ends without a newline -- which puts\nthe validate face under corpus_documents_validate_cleanly for free.\n\na_mappings_own_entry_is_untouched_by_the_merged_key_check flipped exactly\nas b021 §4.2 predicted: the half that pinned the refusal now asserts the\nwrite succeeds, and the half that keeps b020's merged-key reason off a case\nthat is not a merge is unchanged.",
          "timestamp": "2026-08-24T17:58:31+02:00",
          "tree_id": "1fd201ec1a5794556c712c38dd2304da3170f120",
          "url": "https://github.com/zoosky/yqr/commit/e16d6a6eb2a61ce35f561b161aaa9064f514fe64"
        },
        "date": 1787587200164,
        "tool": "cargo",
        "benches": [
          {
            "name": "parse/nested_path",
            "value": 577,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "eval_str/field_access",
            "value": 5675,
            "range": "± 116",
            "unit": "ns/iter"
          },
          {
            "name": "eval_str/iterate_100",
            "value": 261446,
            "range": "± 2498",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "127824+zoosky@users.noreply.github.com",
            "name": "Zoo Sky",
            "username": "zoosky"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "0f99a7406c97e61d670ef4341930f8a19547dab7",
          "message": "chore: release v0.7.1 (#103)\n\nThree fixes, no new surface, four commits since v0.7.0.\n\nTwo arrive with the YAML engine moving to noyalib 0.0.28 -- b021 (a blank\nvalue could not be written into, and the refusal denied a path yqr could\nread) and b022 (a `:` at end of input was not a value indicator, so\n`validate` reported Y001 on valid YAML). Both were defects yqr reported;\nb021's fix was yqr's own commit upstream. They close the last two bugs yqr\nhad open, against that engine or anywhere else.\n\nThe third is b023: `yqr --version` printed an empty commit hash in every\nbinary installed from crates.io, because build.rs never checked whether\n`git` had succeeded.\n\nPatch rather than minor. The library exports in src/lib.rs are unchanged,\nand so is every CLI flag. b021 does change observable behaviour, but in the\ndirection that cannot break a working script: an assignment that exited 5\nnow exits 0 and writes. That is the opposite of v0.7.0's b019 change, which\ntook a passing exit code away and earned a Breaking section for it.\n\nVersion bumped in Cargo.toml, Cargo.lock (via cargo check), and the JSON-LD\nsoftwareVersion in the site template, which m001 §3 lists and which nothing\nfails without.\n\nVerified: local-ci.sh green, the site builds under --strict-links and the\nrendered index.html carries 0.7.1.",
          "timestamp": "2026-08-24T18:27:14+02:00",
          "tree_id": "0e3e482fdadb750702b082b09466cfccd73c5ad4",
          "url": "https://github.com/zoosky/yqr/commit/0f99a7406c97e61d670ef4341930f8a19547dab7"
        },
        "date": 1787588917033,
        "tool": "cargo",
        "benches": [
          {
            "name": "parse/nested_path",
            "value": 582,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "eval_str/field_access",
            "value": 5373,
            "range": "± 48",
            "unit": "ns/iter"
          },
          {
            "name": "eval_str/iterate_100",
            "value": 259394,
            "range": "± 1955",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "127824+zoosky@users.noreply.github.com",
            "name": "Zoo Sky",
            "username": "zoosky"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "3536b8deb873b825345f4097f46a60e7b685882c",
          "message": "chore(marketing): link the site from crates.io, and re-measure the yq claims (#104)\n\n* chore(marketing): link the site from crates.io, and re-measure the yq claims\n\nTwo things, both from the same finding: the comparison pages were measured\nonce and left, and both sides of them had rotted.\n\nCargo.toml gains `homepage` and `documentation`. crates.io renders\n`repository` on its own, so a reader landing there had no route to the\nguide site at all -- the one surface where someone about to run\n`cargo install yqr` decides whether to. Aggregators read the same fields;\nlib.rs has already referred traffic from this metadata.\n\nk001 §7's re-measure trigger fired for the first time. yq moved v4.53.3 to\nv4.53.6, the comparison was re-run in full against a scratch 4.53.6 binary,\nand one claim is dead: yq no longer injects an `!!merge` tag on a round\ntrip. That was a regression on yq's side, fixed upstream in v4.53.4\n(#2705), five days after this plan measured it -- so yqr had been\npublishing a bug that no longer existed. The page now says two changes, not\nthree, and states the withdrawn one as withdrawn rather than deleting it.\n\nThe same pass found two claims stale in yqr's own favour, both understating\nit: \"no `+` on values\" (arithmetic shipped in 0.7.0) and \"computed\nright-hand sides live on the yq side\" (`.n = .n + 1` works). Under-promising\nis the cheaper error, not a harmless one.\n\nEverything else held on 4.53.6: the replicas edit, the scalar reads, the\ndeleted blank line, the comment-shape-on-a-key no-op, `head_comment`\nplacement, and `reverse` re-emitting the document.\n\nk001 also gets its §3 boundary list rebuilt against v0.7.1 -- six of the\neight things it told the pages not to imply have since shipped -- and its\n§6 known gap closed: f021 moved the spec tree off the public site, so the\nsitemap is 9 entries with no spec URLs, and the accent sitemap-exclusion\nworkaround is no longer something yqr needs.\n\nm001 §3 gains the check, so the next release runs it rather than the next\nperson who happens to look.\n\n* docs(compare): route by job, and drop the archaeology\n\nThe page argued a case: here is the one thing yqr does that yq does not,\nbuilt through agreement to divergence, with the answer at the end. A reader\narrives asking which tool to use, so the answer now comes first -- a\njob-to-tool table, then the evidence for each tool's jobs.\n\nSame measurements, same concessions, and yq still holds the longer list of\njobs: questions across a document, building documents that do not exist,\nformat conversion, several operations in one expression. yqr holds edits\nthat get reviewed, exact reads, verification, and in-place rename/comment/\nreorder. Two new sections carry their own measured output -- yq's `select`\nand `length`, `-n` construction, `-o=json`, and chained `-i` edits; and\n`validate --strict` catching a duplicate key that yq passes through at exit\n0.\n\nThe withdrawn `!!merge` claim is gone rather than annotated. A reader\nchoosing between two tools has no use for what one of them used to do, and\na paragraph explaining a correction reads as a page arguing with itself.\nThe correction stays in k001 §8, which is what a record is for.\n\nEvery console block was re-run against yq v4.53.6 and yqr v0.7.1.",
          "timestamp": "2026-08-25T22:47:57+02:00",
          "tree_id": "2feb9888ac3a0a615c96f48bccc024a49b4a3f72",
          "url": "https://github.com/zoosky/yqr/commit/3536b8deb873b825345f4097f46a60e7b685882c"
        },
        "date": 1787690957740,
        "tool": "cargo",
        "benches": [
          {
            "name": "parse/nested_path",
            "value": 586,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "eval_str/field_access",
            "value": 5830,
            "range": "± 66",
            "unit": "ns/iter"
          },
          {
            "name": "eval_str/iterate_100",
            "value": 271029,
            "range": "± 1108",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "127824+zoosky@users.noreply.github.com",
            "name": "Zoo Sky",
            "username": "zoosky"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "4bc36bfe4d5e90bcbf1642b98e9d774dbf0330cb",
          "message": "fix(write): `+=` says what it wants and what to use instead (b024) (#107)\n\nAppending to something that is not a sequence was refused in the engine's\nwords: a \"YAML parse error\" over a document that parsed fine, naming\n`swap_items` -- a primitive from the reorder path -- to someone who had\nasked to append. It is the first thing a jq user hits, since `.n += 1` is\naddition there, and it was found writing the page that had to say so.\n\nMeasuring before fixing widened it. Every append refusal was miscategorised,\nand the empty-sequence one advised \"use `set` with a fragment\", an API yqr\ndoes not expose -- the same defect b020 §3 recorded for `set_value`, which\nis guarded for exactly that reason. The append path never got the same\nguard, and that, rather than one bad sentence, was the bug.\n\n`append_item` now checks the precondition against yqr's own typed model\nbefore calling the engine. The `Append` arm resolves through\n`resolve_update_target` rather than `resolve_target` -- same contract, and\nit returns the current value the check needs.\n\nEach refusal names a remedy, and the remedy differs by what is there: `|=`\nfor a scalar, `=` for a null (which b021 made work), assignment for a\nmapping. Only the numeric arm carries `(. + 1)`, because `(. + 1)` over a\nstring is a type error and f025's rule is that a message names a route that\nworks -- so the test runs all four rather than asserting they were\nmentioned.\n\nOne shape is left and recorded in b024 §7: a non-empty flow sequence, which\nthe typed model cannot tell from a block one. Its message is at least\naccurate and names no internal.",
          "timestamp": "2026-08-26T21:39:46+02:00",
          "tree_id": "ac4c5d213328f10fd4183b48daf2e90fa05331bf",
          "url": "https://github.com/zoosky/yqr/commit/4bc36bfe4d5e90bcbf1642b98e9d774dbf0330cb"
        },
        "date": 1787773267943,
        "tool": "cargo",
        "benches": [
          {
            "name": "parse/nested_path",
            "value": 580,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "eval_str/field_access",
            "value": 5545,
            "range": "± 28",
            "unit": "ns/iter"
          },
          {
            "name": "eval_str/iterate_100",
            "value": 249457,
            "range": "± 1439",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "127824+zoosky@users.noreply.github.com",
            "name": "Zoo Sky",
            "username": "zoosky"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "6c9562ea77b9ec717c9b7f724cf196970f4a40b8",
          "message": "chore: release v0.7.2 (#109)\n\nOne fix in the tool, one in its packaging, and a documentation pass, over\nfive commits since v0.7.1.\n\nb024: `+=` explains itself when it declines instead of reporting a \"YAML\nparse error\" over a file that parsed fine and naming `swap_items`, an\ninternal from the reorder path, to someone who asked to append. Each\nrefusal names a remedy that works, checked by running it.\n\nPackaging: `homepage` and `documentation` are set, so the crates.io page\npoints at the guide and the API docs rather than only at the repository.\nThat page has had no route to the documentation site since the site\nexisted. It takes effect with this publish, since crates.io renders the\nnewest published version's metadata.\n\nDocumentation: every console block on every page re-run against the\nbinary, which found four pages promising something yqr does not do -- a\n`validate` snippet that exits 2, a front page listing arithmetic as\nunavailable nine days after it shipped, a refused `head_comment` write\nshown as working, and two reads of fields absent from the file above them.\nPlus a new page for people arriving from jq.\n\nPatch, not minor. No library export changed and no CLI flag; b024 changes\nonly the text of a refusal that already exited 5.\n\nVersion bumped in Cargo.toml, Cargo.lock (via cargo check), and the JSON-LD\nsoftwareVersion in the site template, which m001 §3 lists and which nothing\nfails without.\n\nVerified: local-ci.sh green, the site builds under --strict-links and the\nrendered index.html carries 0.7.2.",
          "timestamp": "2026-08-27T13:01:21+02:00",
          "tree_id": "6bd25381d7e0d61b46b1a14e9fe12da8b656a122",
          "url": "https://github.com/zoosky/yqr/commit/6c9562ea77b9ec717c9b7f724cf196970f4a40b8"
        },
        "date": 1787828560648,
        "tool": "cargo",
        "benches": [
          {
            "name": "parse/nested_path",
            "value": 590,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "eval_str/field_access",
            "value": 5572,
            "range": "± 19",
            "unit": "ns/iter"
          },
          {
            "name": "eval_str/iterate_100",
            "value": 250983,
            "range": "± 1612",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "127824+zoosky@users.noreply.github.com",
            "name": "Zoo Sky",
            "username": "zoosky"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "b1feefe0c3ce3828095447a3b44b90254bc58c59",
          "message": "fix: stop refusing merge-heavy values files on the alias-anchor ratio (b025) (#110)",
          "timestamp": "2026-09-02T17:25:34+02:00",
          "tree_id": "e5f0110d23d9c88a383404edc815a94efde01243",
          "url": "https://github.com/zoosky/yqr/commit/b1feefe0c3ce3828095447a3b44b90254bc58c59"
        },
        "date": 1788362812543,
        "tool": "cargo",
        "benches": [
          {
            "name": "parse/nested_path",
            "value": 582,
            "range": "± 8",
            "unit": "ns/iter"
          },
          {
            "name": "eval_str/field_access",
            "value": 5830,
            "range": "± 248",
            "unit": "ns/iter"
          },
          {
            "name": "eval_str/iterate_100",
            "value": 266825,
            "range": "± 3086",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "127824+zoosky@users.noreply.github.com",
            "name": "Zoo Sky",
            "username": "zoosky"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "3dd2bf7aa468317a0886771842afe5df87eac1c0",
          "message": "test(corpus): the values corpus and the command-line tier; fix the quadratic validate (b027) (#112)",
          "timestamp": "2026-09-03T07:03:52+02:00",
          "tree_id": "e98ef7837e4567a81b4ee10fd604aa7a4a1bbf1f",
          "url": "https://github.com/zoosky/yqr/commit/3dd2bf7aa468317a0886771842afe5df87eac1c0"
        },
        "date": 1788411909780,
        "tool": "cargo",
        "benches": [
          {
            "name": "parse/nested_path",
            "value": 604,
            "range": "± 8",
            "unit": "ns/iter"
          },
          {
            "name": "eval_str/field_access",
            "value": 5682,
            "range": "± 94",
            "unit": "ns/iter"
          },
          {
            "name": "eval_str/iterate_100",
            "value": 258995,
            "range": "± 1437",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "127824+zoosky@users.noreply.github.com",
            "name": "Zoo Sky",
            "username": "zoosky"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "64380d27fd4f35e2c37d7421ef393028cba27b83",
          "message": "Adopt noyalib 0.0.31: read merge-heavy files everywhere, keep anchors on write (f026) (#113)",
          "timestamp": "2026-09-03T18:41:08+02:00",
          "tree_id": "e509675bd5047e82cb3256e6d25bd838585d1be5",
          "url": "https://github.com/zoosky/yqr/commit/64380d27fd4f35e2c37d7421ef393028cba27b83"
        },
        "date": 1788453752418,
        "tool": "cargo",
        "benches": [
          {
            "name": "parse/nested_path",
            "value": 582,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "eval_str/field_access",
            "value": 5977,
            "range": "± 80",
            "unit": "ns/iter"
          },
          {
            "name": "eval_str/iterate_100",
            "value": 269749,
            "range": "± 9855",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "127824+zoosky@users.noreply.github.com",
            "name": "Zoo Sky",
            "username": "zoosky"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "7396ea1dce05b3830f2cc1e242c3ab2ddb9bb8de",
          "message": "Adopt noyalib 0.0.34: locate the key collision, position stream findings from the stream (f028, b028) (#114)\n\nBump the pin from 0.0.31 to 0.0.34. 0.0.33 raises the located\n`KeyCollisionAt`, which validate did not match, so a collision degraded\nto a generic Y001; validate now matches both forms and the Y102 finding\npoints at the colliding key.\n\nGiving that finding a position exposed b028: the stream parser locates an\nerror relative to the document that failed, and validate had rendered\nthat index against the whole stream since f012. A new helper finds the\nfailing document the way the parser does (mirror its marker rule,\nre-parse in order, require the identical failure) and every location goes\nthrough it; no trusted offset means no position rather than a wrong one.\nThree tests that pinned the artifact are re-baselined.\n\nEmitter changes for block scalars (--normalize only), the #375 span\nchange, and the eval benchmark are measured against the 0.0.31 build and\nrecorded in the spec and CHANGELOG.",
          "timestamp": "2026-09-06T11:46:18+02:00",
          "tree_id": "1dac224f4d1fd09d3c2c67d213bce5aad87bb3ac",
          "url": "https://github.com/zoosky/yqr/commit/7396ea1dce05b3830f2cc1e242c3ab2ddb9bb8de"
        },
        "date": 1788688060821,
        "tool": "cargo",
        "benches": [
          {
            "name": "parse/nested_path",
            "value": 562,
            "range": "± 17",
            "unit": "ns/iter"
          },
          {
            "name": "eval_str/field_access",
            "value": 5939,
            "range": "± 50",
            "unit": "ns/iter"
          },
          {
            "name": "eval_str/iterate_100",
            "value": 273611,
            "range": "± 2309",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "127824+zoosky@users.noreply.github.com",
            "name": "Zoo Sky",
            "username": "zoosky"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "72aa2aa091c1716115a7c70cd50a02c3b3bc95b6",
          "message": "Adopt noyalib 0.0.39: trust the stream location, drop the re-parse (f029) (#116)\n\n* Adopt noyalib 0.0.39: trust the stream location, drop the re-parse (f029)\n\n0.0.36 carries yqr's noyalib#408 (b028): the CST stream parser locates\nan error in the stream, as the typed loaders do. The re-parse in\nvalidate that mapped document-relative positions back is gone; positions\ncome straight from the parser, and the collision's document note is\nderived from the marker split and the error's byte index.\n\n0.0.38 suggests the alias's own name when its anchor lives in an earlier\ndocument; the similar-anchor hint now tells that case apart and says\nthat anchors do not cross ---, instead of the false \"declared in the\nsame document\" the old fallback produced.\n\nThe other changes across 0.0.35-0.0.39 are measured against a 0.0.34\nbuild and recorded in the spec and CHANGELOG: new parser diagnostics\npassed through, one upstream parse change (a tab before - on the first\nline is refused), byte-identical writes and normalize output, flat\nbenchmarks.\n\n* Follow the parser's document split, anchor conflicts at the marker, pin the two refusals (f029 review)\n\nA code review of the adoption confirmed six findings against the built\nbinary, all fixed:\n\n- document_starts mirrored only the --- rule while the CST parser\n  splits by tokens: a --- opens a document only after content, and a\n  ... closes at the end of its line. A directive prologue was noted as a\n  document of its own and a collision after a ... was placed in the\n  wrong document. The split now mirrors both rules, and a test holds it\n  to the lengths of the documents the parser returns across seventeen\n  streams.\n- The cross-document hint keys on the same-name suggestion alone, as\n  upstream's Display does, and says \"appears\" rather than \"is declared\":\n  the parser finds that earlier &x by text, so a comment satisfies it.\n- A merge-conflict file is anchored at its first marker whether or not\n  the parser located its own failure; since noyalib 0.0.36 it always\n  does, at a symptom line.\n- Every located finding in a stream carries the \"in document N\" note.\n- The two accept-to-reject changes are pinned in the CLI suite, where\n  a refused document can live; the corpus is the validator's\n  no-false-positives guard.\n- The stream test is named for what it asserts; render::lines, whose\n  only caller was the old marker search, is gone.",
          "timestamp": "2026-09-07T09:29:48+02:00",
          "tree_id": "94bed920e8077efa29473f740c1895fcf5c7286d",
          "url": "https://github.com/zoosky/yqr/commit/72aa2aa091c1716115a7c70cd50a02c3b3bc95b6"
        },
        "date": 1788766271554,
        "tool": "cargo",
        "benches": [
          {
            "name": "parse/nested_path",
            "value": 557,
            "range": "± 13",
            "unit": "ns/iter"
          },
          {
            "name": "eval_str/field_access",
            "value": 5853,
            "range": "± 30",
            "unit": "ns/iter"
          },
          {
            "name": "eval_str/iterate_100",
            "value": 278948,
            "range": "± 2391",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "127824+zoosky@users.noreply.github.com",
            "name": "Zoo Sky",
            "username": "zoosky"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "f0fed5664991966e40cc5179110d25e5aeb46fe9",
          "message": "Address any mapping key: bracket-quoted segments and the .\"a.b\" field (f030) (#117)\n\nA key holding `.`, `[`, `]` or `*`, the Kubernetes label style, could be\nread through `.[\"a.b\"]` only; every write to it was refused with \"cannot\naddress key\", and `key(...)` on it read null. noyalib 0.0.33 added\nbracket-quoted key segments and `path::push_key` (f028 §4); yqr's path\nlowering now composes every key through it and is total, so a dotted key\nis read as its own bytes and reached by assign, insert, del, key(...),\nline_comment, head_comment, swap, move and -i.\n\nThe parser accepts jq's `.\"a.b\"` wherever it accepts `.a`; it is the same\nstep as `.[\"a.b\"]`.\n\nWith no path left unaddressable, `Resolved::Unaddressable`, the\n`Unaddressable` enum, `PathSeg::is_plain` and `PathSeg::key_is_plain`\nare removed, and yqr-m002 records the three-arm seam. The empty-key\nrename pre-check (a002 §5.3) goes too: `.[\"\"]` names the result, so the\naddressable set stays closed under rename without it.\n\nEvery noyalib Document call yqr makes was probed on 0.0.39 with quoted\npaths before the refusals came out; the spec records the table. Corpus:\none classic, two engine, seven write and two CLI cases on genuine\ndocuments.",
          "timestamp": "2026-09-07T20:27:56+02:00",
          "tree_id": "62aa451693fa71b2d82b25832c13b1ab19a7ef6a",
          "url": "https://github.com/zoosky/yqr/commit/f0fed5664991966e40cc5179110d25e5aeb46fe9"
        },
        "date": 1788805767782,
        "tool": "cargo",
        "benches": [
          {
            "name": "parse/nested_path",
            "value": 553,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "eval_str/field_access",
            "value": 6051,
            "range": "± 46",
            "unit": "ns/iter"
          },
          {
            "name": "eval_str/iterate_100",
            "value": 278472,
            "range": "± 3079",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "127824+zoosky@users.noreply.github.com",
            "name": "Zoo Sky",
            "username": "zoosky"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "306cc0fdf9ce06e8cd3221cdef21aa66d37c4b9b",
          "message": "Adopt noyalib 0.0.41: two fixes on paths yqr does not take (f031) (#118)\n\n0.0.40 fixes the serializer's spelling of a tag a %TAG directive\nresolves and the CST formatter's handling of a mapping used as an\nexplicit key and of keep-chomped scalars. Neither path is yqr's: a tag\nis lowered away at the Value boundary before the emitter sees it, and\nyqr does not call the formatter. 0.0.41 is a lockstep CI release with\nno core change.\n\nMeasured against a main build on 0.0.39: 44 reads, writes, validate\nverdicts and --normalize outputs over the release notes' shapes, the\ncorpus deployment and the production values file, byte-identical with\nthe same exit codes; benchmarks flat. The full suite passes on the bare\nbump with no expectation moved.\n\nThe corpus gains a document holding all three shapes, read byte for\nbyte on the engine path and through .foo on the classic one, so a\nrelease that moves either fix onto the emitter yqr does use fails a\ntest rather than passing silently.",
          "timestamp": "2026-09-07T20:43:38+02:00",
          "tree_id": "1f9d38816683047342c2a94f5d0d95a145922a76",
          "url": "https://github.com/zoosky/yqr/commit/306cc0fdf9ce06e8cd3221cdef21aa66d37c4b9b"
        },
        "date": 1788806707206,
        "tool": "cargo",
        "benches": [
          {
            "name": "parse/nested_path",
            "value": 692,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "eval_str/field_access",
            "value": 5216,
            "range": "± 62",
            "unit": "ns/iter"
          },
          {
            "name": "eval_str/iterate_100",
            "value": 259627,
            "range": "± 4031",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "127824+zoosky@users.noreply.github.com",
            "name": "Zoo Sky",
            "username": "zoosky"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "71dca6107f7e1942584db25cb0cea68d55e585d3",
          "message": "chore: release v0.8.0 (#119)\n\nEleven commits since v0.7.2. Minor, not patch: f030 removed\n`fidelity::Resolved::Unaddressable`, the `Unaddressable` enum and the\ntwo `PathSeg` predicates from the public library API.\n\nThe tool: any mapping key is addressable, dotted ones included, and\n`.\"a.b\"` parses (f030); merge-heavy values files parse everywhere\n(b025); an anchored scalar keeps its anchor on write (b026); `validate`\npositions every finding from the stream, names its document, locates a\nkey collision, and is no longer quadratic (b027, b028); noyalib 0.0.28\nto 0.0.41 across four adoptions, each measured.\n\nDocumentation: every console block on the guide, comparison and README\npages re-run against the 0.8.0 build. What drifted, fixed: the fidelity\npage read `.mode` at the root and showed `640` where the binary prints\n`null`; the validate page showed an indentation error with no position,\nwhich the parser has located since noyalib 0.0.36; the Kubernetes\npage's dotted-key and reorder examples ran against a manifest without\nthe labels and items they address, so the manifest and workflow gained\nthem; the front page and README disagreed on a caret column and both\nwere stale. The README's write and query tables now list what shipped\nin August, replacing an \"unsupported operations\" bullet that named four\noperations that all exist.",
          "timestamp": "2026-09-07T22:08:34+02:00",
          "tree_id": "e941f5cacf59f08957e81906e9f6d7bffe30afda",
          "url": "https://github.com/zoosky/yqr/commit/71dca6107f7e1942584db25cb0cea68d55e585d3"
        },
        "date": 1788811795954,
        "tool": "cargo",
        "benches": [
          {
            "name": "parse/nested_path",
            "value": 562,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "eval_str/field_access",
            "value": 5817,
            "range": "± 95",
            "unit": "ns/iter"
          },
          {
            "name": "eval_str/iterate_100",
            "value": 274758,
            "range": "± 1050",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "127824+zoosky@users.noreply.github.com",
            "name": "Zoo Sky",
            "username": "zoosky"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "e7b0a36c8335a92fea08ed092af9006f303f5b6b",
          "message": "Collection right-hand sides, and two corruptions the measurement found (f032, b029, b030) (#120)",
          "timestamp": "2026-09-08T11:14:25+02:00",
          "tree_id": "b11a1dea662888d3fe5f164f0e06abd374870d80",
          "url": "https://github.com/zoosky/yqr/commit/e7b0a36c8335a92fea08ed092af9006f303f5b6b"
        },
        "date": 1788858951443,
        "tool": "cargo",
        "benches": [
          {
            "name": "parse/nested_path",
            "value": 559,
            "range": "± 18",
            "unit": "ns/iter"
          },
          {
            "name": "eval_str/field_access",
            "value": 5612,
            "range": "± 88",
            "unit": "ns/iter"
          },
          {
            "name": "eval_str/iterate_100",
            "value": 270944,
            "range": "± 1731",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "127824+zoosky@users.noreply.github.com",
            "name": "Zoo Sky",
            "username": "zoosky"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "4c8d5760584d4e68d17f9542cdf569909582d1a3",
          "message": "Fix six code-review findings on f032, including a regression on main (#121)\n\n* Fix six code-review findings on f032\n\nThree behaviour fixes and three documentation corrections. The review ran\nagainst the f032 branch; the findings arrived after it merged, so this is\na follow-up. One of them is a regression now live on main.\n\nA flow collection carrying an &anchor or a !tag does not start with `[`,\nso the b029 guard read it as a block collection: `.k = 5` over\n`k: &an {a: 1}` is refused on main today, an edit that worked before\nf032, and the tag case shadows write::anchor's accurate message. The\nproperties are skipped before the prefix test now, with tests for both\nspellings and for the anchored block that must stay refused.\n\nThe collection-over-a-scalar refusal named one remedy for every shape and\nit was wrong for two. `del` shifts a sequence's items up, so the same\npath then names the next one and the refusal repeats; the route in is\n`+=`. `del` on an entry left empty is itself refused, so that shape gets\nno promise. Each remedy is executed by a test rather than asserted to\nexist.\n\nThe changelog claimed every write is checked against the document it\nstarted from; the guard runs on value assignment only, and the other\npaths keep the guards they already had. It also described the CRLF\nlimitation as applying to multi-line strings when a collection\nreplacement that grows the line count is refused the same way.\n\nThe measured cost of the guard, 24 ms to 26 ms on the 282 KB values\nfile, is recorded in f032 §3.2 rather than acted on: two milliseconds\ndoes not justify threading the current value through the writer seam.\n\n* docs(specs): file b031, the empty entry that cannot be deleted (f032 review)\n\nThe f032 review wanted a remedy to name in the scalar-to-collection\nrefusal, and `del` then assign fails for an entry left empty. Measuring\nthat made it a bug worth filing rather than a footnote.\n\n`del(.k)` over `k:` with nothing after the colon answers \"cannot delete\nk: cannot locate its bytes\", while the same value written `k: null`\ndeletes fine — two spellings of one value behaving differently, the\nshape b021 and b022 both had. It is wider than delete: line_comment\nrefuses the same entry with a different message, while read, assignment\nand rename all work.\n\nOne cause behind both faces. Each derives what it needs from span_at,\nthe value's span, which an implicit null does not have, though key_span\nresolves and the entry is perfectly locatable.\n\nUpstream's Document::remove handles every shape yqr refuses, including\nthe trailing comment and the empty sequence item, so the filing records\ntwo routes without choosing: derive the range from the key, or delegate\nthis class as the flow class already is.\n\n* Address the second review round: a property needs no space, and file f033\n\nThree wording and correctness fixes, and one filing.\n\nYAML forbids a flow indicator inside an anchor name, so no space is\nrequired between a property and its value. after_properties split on\nwhitespace alone, so `k: &an{a: 1}` left `1}` behind and read as a block\ncollection — the same wrong diagnosis the round before fixed, one\nspelling further out. It stops at a flow indicator now. That shape is\nstill refused, by the anchor writer's own re-parse guard, but for the\nreason that is true; a tag cannot be written that way at all, since\nnoyalib rejects it at parse time.\n\nThe sequence remedy named `+=`, which appends rather than replaces. The\nmessage says that outright now: there is no in-place route, and `+=` is a\ndifferent edit that does work.\n\nThe null remedy interpolated the key name through a fallback reachable\nonly at the root, where the advice would have read `del(.)`. It names no\nkey now.\n\nf033 files the 500-line rule: write.rs is 1259 production lines against\na limit of about 500, the write/ directory already exists, and each round\nadds to the file rather than to it. Filed rather than done, because the\nshape of the split deserves thought rather than moving whichever function\nwas touched last.",
          "timestamp": "2026-09-08T21:14:08+02:00",
          "tree_id": "4b0351730cc9a3d1b0b6e46f9e3ccef58179bc91",
          "url": "https://github.com/zoosky/yqr/commit/4c8d5760584d4e68d17f9542cdf569909582d1a3"
        },
        "date": 1788894932086,
        "tool": "cargo",
        "benches": [
          {
            "name": "parse/nested_path",
            "value": 557,
            "range": "± 8",
            "unit": "ns/iter"
          },
          {
            "name": "eval_str/field_access",
            "value": 5460,
            "range": "± 93",
            "unit": "ns/iter"
          },
          {
            "name": "eval_str/iterate_100",
            "value": 267115,
            "range": "± 799",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "127824+zoosky@users.noreply.github.com",
            "name": "Zoo Sky",
            "username": "zoosky"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "5c94d392d126f7a7ae7b350b35b7ea2d93805837",
          "message": "Delete an entry that was left empty, and say why one cannot be commented (b031) (#122)\n\nAn entry written `k:` with nothing after the colon could be read,\nassigned and renamed but not deleted or commented. Both faces asked for\nthe value's span, which an implicit null does not have, while the key's\nspan resolves and the entry is perfectly locatable.\n\nThe delete face is fixed in yqr. The range comes from the key token when\nthe value owns no bytes, through an infallible sibling of\nowned_line_span: it needs no backward marker scan, because the key is\nthe entry's first content byte rather than something below it, and no\nmulti-line extent, because a value occupying no bytes occupies no lines.\nEvery layout is covered by a test, since each is a different thing to\nget wrong at its edges.\n\nDelegating the mapping shapes to upstream instead was measured and\nrejected. For a single-line entry upstream takes an unguarded fast path,\nwith no re-parse and no typed oracle, so delegation would have moved\nfive of six shapes out from under yqr's structural-integrity contract. A\nduplicate-key test pins that the yardstick still governs them.\n\nThe empty sequence item is delegated, for the flow reason rather than a\ncapability one: it has no key span either, and the only route left is\nthe column-counting scan b006 removed, which would be a second copy\nrather than a second opinion. The sole such item is refused in yqr's\nwords, because upstream refuses it as a parse error over a document that\nparsed fine. The b014 risk did not materialise: upstream refuses that\nshape before the splice.\n\nThe comment face stays refused and is upstream's. comments_at reports an\nempty bundle for the shape, both setters refuse, and both removers\nreturn Ok having done nothing, so relaxing yqr's check would trade a\nclear refusal for a worse one. What changed is that it says which case\nit is and names `.k = \"\"`, which is the remedy that works: `.k = null`\nis an equal-value write and the b018 guard skips it. The read side is\npinned unmoved with the coupling named, so reading a comment and writing\nit back stays a no-op.\n\nThe f032 refusal's per-shape hedge for this null goes with it: the\nordinary remedy now works there.\n\nAlso records noyalib#421 and #423, filed with fixes in PRs #422 and\n#424, in the b029 and b030 specs.",
          "timestamp": "2026-09-09T06:52:25+02:00",
          "tree_id": "c7d1957a4fcd5ab506b1be4ddf613644b806197a",
          "url": "https://github.com/zoosky/yqr/commit/5c94d392d126f7a7ae7b350b35b7ea2d93805837"
        },
        "date": 1788929622978,
        "tool": "cargo",
        "benches": [
          {
            "name": "parse/nested_path",
            "value": 573,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "eval_str/field_access",
            "value": 5823,
            "range": "± 81",
            "unit": "ns/iter"
          },
          {
            "name": "eval_str/iterate_100",
            "value": 278566,
            "range": "± 1600",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "127824+zoosky@users.noreply.github.com",
            "name": "Zoo Sky",
            "username": "zoosky"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "2d1bcd8fa242c933d2f846cbc86923cf8b1b0cbd",
          "message": "Split the write tier into its directory module (f033) (#123)",
          "timestamp": "2026-09-09T07:19:23+02:00",
          "tree_id": "a97e2a9406d5baefda1e5c1a4383a551283aa325",
          "url": "https://github.com/zoosky/yqr/commit/2d1bcd8fa242c933d2f846cbc86923cf8b1b0cbd"
        },
        "date": 1788931242320,
        "tool": "cargo",
        "benches": [
          {
            "name": "parse/nested_path",
            "value": 561,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "eval_str/field_access",
            "value": 5895,
            "range": "± 32",
            "unit": "ns/iter"
          },
          {
            "name": "eval_str/iterate_100",
            "value": 278873,
            "range": "± 8205",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "127824+zoosky@users.noreply.github.com",
            "name": "Zoo Sky",
            "username": "zoosky"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "83992e6594ed2113397eea4326b0d55332d408e3",
          "message": "fix(specs): pin the insert-anchor comment defect as b032, file b033 (#128)\n\n* test(testbed): the set_comment op and three shapes behind noyalib#426\n\nThe comment question the testbed was built to answer needed one more\ndirection. Reading a comment on an entry with no value and deleting the\nentry were covered; setting one was not, and setting is where the peers\ndiffer most usefully.\n\n`set_comment` writes an inline comment at the case's path and records\nthe resulting document. Three shapes join it: a comment at end of input\nwith no final newline, the same entry nested one level down, and the\nempty sequence item, which is the shape noyalib#426 deliberately leaves\nout and now has recorded evidence for. Both peers orphan the existing\ncomment onto a line of its own there, which is the argument for\nexcluding it rather than inventing an answer.\n\nThe record is regenerated and the check is clean across all five\nimplementations.\n\n* fix(specs): pin the insert-anchor comment defect as b032, file b033\n\nAdding a key to a mapping whose last entry is a nested block collection\nwrites the new key below the comment that follows it. A comment\ndocumenting the next top-level key ends up documenting the new one:\n`head_comment(.revision)` goes from the comment's text to null on a\nwrite that named neither.\n\nEvery original byte survives in its original order, so this is not a\nfidelity break and no guard can see it. The typed oracle, the re-parse\nguard, the integrity check and `validate --strict` all ask about\nvalues, and a comment is not a value. It is the third defect of that\nclass after b029 and b030.\n\nThe cause is the insert anchor upstream, and the anchor moved to the\nspan tree to fix b012, which was yqr's own filing. So a yqr fix caused\nthis and yqr shipped it for three weeks. Fixed upstream in noyalib#427;\nnothing is patched here, because yqr does not compute the anchor and\nreimplementing it is the indentation heuristic b006 removed.\n\nThe behaviour is pinned as it behaves, per m003: a corpus write case, a\nCLI test that reads the detached comment back, and five unit tests\nincluding two controls that must survive the upstream fix unchanged.\nAdopting the fixed release flips the rest, which is the signal the\nadoption delivered something.\n\nFiling b033 alongside: yqr reads no head comment above a key whose\nvalue is a block collection, because its own scan anchors on the key\nand upstream's `comments_at` anchors on the value, which starts a line\nlower. That is the reader that could have caught b032, blind on exactly\nthe shape b032 needs, and it is why the corpus case had to be built on\na scalar-valued key.\n\n* docs(specs): record the upstream PR's scope and who settled the tie\n\n`set_path` reaches the same anchor upstream and is covered there, but\nyqr never takes that route: a path with a missing intermediate level is\na no-op here rather than a creation, so yqr's exposure is the\nsingle-level insert the tests already pin.\n\nThe equal-column case is no longer an open judgment call. The\nreporter's follow-up names it as part of the defect and expects the new\nkey above the comment, which is what noyalib#427 does, and the root\nmapping rides on the same rule since both columns are 0 there.\n\n* test(testbed): record the tab-indented comment split behind noyalib#428\n\nSweeping 220 shapes through the insert to validate the noyalib#427 fix\nturned up three that change from success to refusal, all a nested block\nfollowed by a comment indented with a literal tab.\n\nThe anchor is not the cause. noyalib accepts a tab-indented comment\nafter a plain scalar and rejects it after a quoted one, so its answer\ndepends on the quote style of the line above, which no rule about tabs\nshould. Refusing is the better of the two answers here, so yqr needs no\nworkaround; the split itself is the defect.\n\nTwo cases record it. Four of the five implementations reject both\ndocuments, js-yaml accepts both, and noyalib is the only one that gives\ntwo answers, which is the argument the filing rests on.\n\n* docs(specs): file b034 and record what the sweep separated\n\nReviewing yqr's own noyalib#427 found that the patch as first written\nskipped every blank line as trivia, which truncated a keep-chomped\nblock scalar: the value went from \"x\\n\\n\" to \"x\\n\" on an insert that\nnamed a different key. Worse than the bug it was fixing, because it\nchanges a value rather than where a comment sits, and the byte diff\nstill reads as a clean insertion. Fixed on that branch, with eight\ntests asserting the value as well as the bytes.\n\nConfirming the fix swept 374 shapes through both insert tiers, checking\ntwo invariants per insert: that the output differs from the input only\nby the added line, and that the document minus the added key loads back\nexactly as before. Only the second sees this class, since the blank\nlines are all still present, on the wrong side of the new key. A\nbyte-fidelity check is not a value-fidelity check, and b032 now says so\nwhere the next round will read it.\n\nEight shapes still lose a value, identically with the patch, without\nit, and on the published 0.0.43. That identifies them as pre-existing\nrather than fallout: upstream trims a nested kept scalar's blank lines\nas though they were the anchor's trivia. Filed as noyalib#429 and as\nb034 here, where the visible face is a refusal that blames a merge the\nfile does not have. The capability is not yqr's to restore; the wording\nis, and that is deferred until #429 answers.\n\n* test(cli): pin the insert path beside a kept block scalar\n\nA `|+` scalar keeps the blank lines at its end as part of its value, so\na new key must go below them. yqr covered that for `del` and covered\nnothing on the insert path, which is where yqr's own noyalib#427 first\nput the key above the blank and took a line off the value at exit 0.\n\nThree tests. The working shape asserts the document and then reads the\nscalar back, which is the assertion that matters: the byte comparison\npasses on the truncation, because the blank lines are all still there,\non the wrong side of the new key. Clip and strip are controls that must\nnot move when b034 is fixed. The refusal asserts exit 5 and that\nnothing was written, and deliberately not the message, since the\nmessage is the part expected to change.",
          "timestamp": "2026-09-10T08:59:35+02:00",
          "tree_id": "d778b8c5da03293d8cc28a6982c7391968fd7617",
          "url": "https://github.com/zoosky/yqr/commit/83992e6594ed2113397eea4326b0d55332d408e3"
        },
        "date": 1789023653174,
        "tool": "cargo",
        "benches": [
          {
            "name": "parse/nested_path",
            "value": 564,
            "range": "± 38",
            "unit": "ns/iter"
          },
          {
            "name": "eval_str/field_access",
            "value": 5890,
            "range": "± 35",
            "unit": "ns/iter"
          },
          {
            "name": "eval_str/iterate_100",
            "value": 278223,
            "range": "± 7813",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "127824+zoosky@users.noreply.github.com",
            "name": "Zoo Sky",
            "username": "zoosky"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "5c980ffb32d2eba9c9820704e1f700d00658fd0a",
          "message": "chore(deps): adopt noyalib 0.0.43, two lockstep releases with no source change (#129)\n\n0.0.42 and 0.0.43 ship noyalib's VS Code extension. A diff of the two\npublished crates finds only version strings and packaging metadata; every\nfile under src/ is byte-identical to 0.0.41's, so yqr builds the same\nengine. The suite passes with no expectation moved.\n\nNeither release carries yqr's open upstream PRs (#422, #424, #426, #427),\nso b032 and b034 stay open. Recorded in f034.",
          "timestamp": "2026-09-11T07:14:21+02:00",
          "tree_id": "f41863545df8003e45d874a5650e8e6f9963ac24",
          "url": "https://github.com/zoosky/yqr/commit/5c980ffb32d2eba9c9820704e1f700d00658fd0a"
        },
        "date": 1789103744941,
        "tool": "cargo",
        "benches": [
          {
            "name": "parse/nested_path",
            "value": 580,
            "range": "± 12",
            "unit": "ns/iter"
          },
          {
            "name": "eval_str/field_access",
            "value": 5818,
            "range": "± 30",
            "unit": "ns/iter"
          },
          {
            "name": "eval_str/iterate_100",
            "value": 269088,
            "range": "± 1547",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "127824+zoosky@users.noreply.github.com",
            "name": "Zoo Sky",
            "username": "zoosky"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "867e6a436e0b39fc8cd5be52e66eac766a7386fc",
          "message": "Adopt noyalib 0.0.44: close b032 and b034, no production code change (#130)",
          "timestamp": "2026-09-18T14:57:21+02:00",
          "tree_id": "c7d1c590fd47b94abbe568b257b66239c5a7eeac",
          "url": "https://github.com/zoosky/yqr/commit/867e6a436e0b39fc8cd5be52e66eac766a7386fc"
        },
        "date": 1789736329145,
        "tool": "cargo",
        "benches": [
          {
            "name": "parse/nested_path",
            "value": 562,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "eval_str/field_access",
            "value": 6179,
            "range": "± 157",
            "unit": "ns/iter"
          },
          {
            "name": "eval_str/iterate_100",
            "value": 279904,
            "range": "± 10154",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "127824+zoosky@users.noreply.github.com",
            "name": "Zoo Sky",
            "username": "zoosky"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "2b32681d6e40483012609a724bcf88300cc11d40",
          "message": "Adopt noyalib 0.0.45: close b033, no production code change (#131)\n\n* Adopt noyalib 0.0.45: close b033, no production code change\n\nThe release carries yqr's noyalib#442, taken verbatim into release PR\n#443. A leading comment is now measured from the entry's key line\nrather than from its value, which for a block collection starts a line\nlower. yqr's reader and upstream's comments_at now agree, so a head\ncomment above spec: or resources: reads, where it read null. b033 was\nyqr's last open bug.\n\nThe fix reaches the write side too. head_comment(.k) = \"...\" and\ndel(head_comment(.k)) on a block-valued key go through; upstream's\nleading-comment mutator refused multi-line entries before. On 0.0.44\nupstream also reported a first child's comment as the parent's, and its\nremover would delete it when asked about the parent. yqr's count guard\nstopped that with a message about blank lines that did not fit; the\nrefusal now says the parent has no comment.\n\nOne case moves toward refusing: a blank-separated comment above a\nblock-valued key is now protected, as it always was for a scalar-valued\nkey.\n\nFour pinned expectations flip. The two t8 corpus cases also carried a\nwrong explanation: the blank line sits above the comment, not between\nit and the key. Three tests are added, and the Kubernetes guide no\nlonger lists a block-valued head_comment as refused.\n\nThe release's other fixes (the fragment set duplicate-key guard, the\nborrowed reader's !!str, Spanned's parser toggles) are on paths yqr\ndoes not call. Benchmarks show only the run-order drift f035 recorded.\nf037 has the measurements.\n\n* Correct the resolved-bug count and the head-comment write history\n\nThe bug tracker summary said 33 resolved and listed 31. It is 34, the\nlist now names b025, b026 and b027, which it had been missing since\nbefore this branch.\n\nThe changelog said a head comment above a block-valued key was refused\nbefore. Adding one above a one-line block already worked on 0.0.44;\nadding above a longer block, and replacing or deleting an existing\ncomment, were the refused cases. f037 section 2.2 records the one-line\ncase as its own row, and the tracker entry says the same.",
          "timestamp": "2026-09-18T22:51:51+02:00",
          "tree_id": "02c313b1d3ece3b91f7e660fcca9edca570fe4ae",
          "url": "https://github.com/zoosky/yqr/commit/2b32681d6e40483012609a724bcf88300cc11d40"
        },
        "date": 1789764792431,
        "tool": "cargo",
        "benches": [
          {
            "name": "parse/nested_path",
            "value": 588,
            "range": "± 10",
            "unit": "ns/iter"
          },
          {
            "name": "eval_str/field_access",
            "value": 5713,
            "range": "± 18",
            "unit": "ns/iter"
          },
          {
            "name": "eval_str/iterate_100",
            "value": 271323,
            "range": "± 1782",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "127824+zoosky@users.noreply.github.com",
            "name": "Zoo Sky",
            "username": "zoosky"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "2c932b75ae6bd9895c135fe5969e59dd20edb7a4",
          "message": "Merge pull request #132 from zoosky/feature/f036-scalar-over-block\n\nWrite a scalar over a block collection on the key's own line (f036)",
          "timestamp": "2026-09-19T09:33:14+02:00",
          "tree_id": "b207fae443be51c7d8235ac96da724027f9b2291",
          "url": "https://github.com/zoosky/yqr/commit/2c932b75ae6bd9895c135fe5969e59dd20edb7a4"
        },
        "date": 1789803272400,
        "tool": "cargo",
        "benches": [
          {
            "name": "parse/nested_path",
            "value": 570,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "eval_str/field_access",
            "value": 5821,
            "range": "± 144",
            "unit": "ns/iter"
          },
          {
            "name": "eval_str/iterate_100",
            "value": 279296,
            "range": "± 1499",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "127824+zoosky@users.noreply.github.com",
            "name": "Zoo Sky",
            "username": "zoosky"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "879b5b118f8b14211d1023dd7a88f2ea1f526c0b",
          "message": "chore: release v0.8.1 (#133)",
          "timestamp": "2026-09-22T10:46:17+02:00",
          "tree_id": "19cd07a6062c291a01d974d42f2a83189b8cf7c5",
          "url": "https://github.com/zoosky/yqr/commit/879b5b118f8b14211d1023dd7a88f2ea1f526c0b"
        },
        "date": 1790066860442,
        "tool": "cargo",
        "benches": [
          {
            "name": "parse/nested_path",
            "value": 572,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "eval_str/field_access",
            "value": 5856,
            "range": "± 189",
            "unit": "ns/iter"
          },
          {
            "name": "eval_str/iterate_100",
            "value": 280322,
            "range": "± 3849",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "127824+zoosky@users.noreply.github.com",
            "name": "Zoo Sky",
            "username": "zoosky"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "e5e887e9530bdafb443e1f759dd82197e91c1843",
          "message": "Merge pull request #134 from zoosky/chore/noyalib-0.0.51\n\nchore(deps): adopt noyalib 0.0.51 before the v0.8.1 release",
          "timestamp": "2026-09-23T19:05:44+02:00",
          "tree_id": "0bda09cc0e704462fff6b863645ce34c2406a79a",
          "url": "https://github.com/zoosky/yqr/commit/e5e887e9530bdafb443e1f759dd82197e91c1843"
        },
        "date": 1790183224256,
        "tool": "cargo",
        "benches": [
          {
            "name": "parse/nested_path",
            "value": 465,
            "range": "± 11",
            "unit": "ns/iter"
          },
          {
            "name": "eval_str/field_access",
            "value": 4778,
            "range": "± 36",
            "unit": "ns/iter"
          },
          {
            "name": "eval_str/iterate_100",
            "value": 221800,
            "range": "± 2109",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "127824+zoosky@users.noreply.github.com",
            "name": "Zoo Sky",
            "username": "zoosky"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "22a8fc41b739dcc0d85bb000e2a525eef15e0cb2",
          "message": "chore(deps): adopt noyalib 0.0.56 (#136)\n\nFive upstream releases since the pinned 0.0.51. No production code\nchanges: all 565 tests pass with no expectation moved, and every\ncorpus, CLI and fidelity case is byte-identical.\n\nThe three parse-behaviour changes the releases advertise were measured\nagainst a 0.0.51 control build rather than taken from the notes, and\nnone is reachable through yqr:\n\n- 0.0.56 caps nesting at 256 levels on every path. yqr's own parse\n  configuration already refuses at 128 levels, so the cap sits behind a\n  limit yqr enforces first; a 300-level document fails identically on\n  both builds (exit 5, Y001 from validate).\n- 0.0.55 makes a verbatim tag name exactly its contents and refuses an\n  implicit flow key over 1024 characters. Both shapes read, validate\n  and normalize byte-identically on both builds through yqr's entry\n  points.\n\nThe rest is additive and unused here: structured diagnostics (0.0.52),\nparser-budget parity for the typed deserializer (0.0.53, upstream\nGHSA-4xcc-23fx-w2wj), bounded reader entry points (0.0.54), and limits\nenforced on every loader including the CST (0.0.55). yqr hands the\nengine complete strings and reads through the stream entry points, all\nof which already charged their budgets.",
          "timestamp": "2026-10-08T17:22:11+02:00",
          "tree_id": "93e9e5955df968a87c96627a744ae87ebb86b5bf",
          "url": "https://github.com/zoosky/yqr/commit/22a8fc41b739dcc0d85bb000e2a525eef15e0cb2"
        },
        "date": 1791473016432,
        "tool": "cargo",
        "benches": [
          {
            "name": "parse/nested_path",
            "value": 359,
            "range": "± 26",
            "unit": "ns/iter"
          },
          {
            "name": "eval_str/field_access",
            "value": 4117,
            "range": "± 222",
            "unit": "ns/iter"
          },
          {
            "name": "eval_str/iterate_100",
            "value": 178923,
            "range": "± 11127",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "127824+zoosky@users.noreply.github.com",
            "name": "Zoo Sky",
            "username": "zoosky"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "9ee003bfc1886a9b5d47c9436a51ecc4ccc9b3b6",
          "message": "feat: validate --schema — JSON Schema validation with source spans (f040) (#137)\n\n* feat: validate --schema, JSON Schema validation with source spans\n\nThe f012 §5.1 follow-up, shipped as f040. Every document of every\ninput is validated against a JSON Schema 2020-12 document (written in\nYAML or JSON), and each violation renders as the same rustc-style\ndiagnostic as every other finding: the violation's typed instance path\nmaps one-to-one onto the fidelity engine's Path, and resolve maps that\nto a byte span in the original source. Pointer-only schema validators\ndo not offer the position; the note line still carries the exact\ninstance path for scripts.\n\nThree new codes in the registry. Y201 is one violation, positioned at\nthe resolved span -- or, for merge- and alias-expanded content with no\nbytes of its own, at the nearest enclosing node that has some (an\nalias anchors at its definition, matching where a write through it\nlands). Y202 is an unusable schema file, rendered once against the\nschema and stopping the run: validating files against no schema and\nreporting zero findings would be the false green f012 §3.1 exists to\nprevent. Y203 is a document the JSON data model cannot represent (a\nnon-finite float); it is reported rather than coerced, because a\nschema validating a silently altered value returns a verdict about a\ndocument that does not exist.\n\nThe schema engine is jsonschema 0.58 with default features off, so the\nresolve-http and resolve-file resolvers are compiled out and no build\nof yqr can resolve an external $ref. Violations come from iter_errors,\nnever from an aggregated error string. The dependency is always-on\nrather than feature-gated -- a flag that exists in some builds would\nneed a gated CLI corpus and qualified docs -- at a measured cost of\n+3.56 MiB release binary and 44 crates, none of them network, TLS or\nasync; cargo audit is clean on the full tree.\n\n17 unit tests pin the pointer-to-span mapping, the fallback rule and\nthe Y202/Y203 taxonomy; 9 black-box CLI tests and 5 corpus CLI cases\ncover the flag end to end, including stdin input, an unusable schema,\nan unreadable schema (exit 5) and --schema - (usage error). The\nvalidate guide documents the flag with captured output.\n\n* fix: apply the eight f040 code-review findings\n\nA full-branch review returned eight findings; all are applied and\nrecorded in the spec's new §6.\n\nCorrectness and wording:\n- A Y201 message past a 256-character budget renders the validator's\n  masked form, so a root-level violation over a large document no\n  longer prints the whole document as its own diagnostic header. Two\n  tests pin both sides of the budget.\n- The schema pass no longer rides on two parse paths agreeing. All\n  checks run over one parse: validate::check hands its documents to\n  the schema pass through the engine's new open_parsed constructor,\n  the gate is the reported Y001/Y002 itself, and the engine arms\n  report a backstop finding instead of silently skipping.\n- A schema whose root value leaves the JSON data model no longer\n  renders a message ending in a dangling 'at '; the location is a\n  note that names the document root.\n- Every Y202 carries the same help line: the non-UTF-8 schema\n  diagnostic is built by schema::encoding_unusable instead of\n  patching the input-oriented encoding finding in main.\n- An empty schema file says 'schema file holds no document' instead\n  of 'the file holds 0'.\n\nStructure and cost:\n- Five black-box CLI tests that repeated corpus cases one for one are\n  removed; the remaining CLI tests cover only what a corpus case\n  cannot express, and a new one covers a schema file with invalid\n  bytes.\n- Every input and the schema file are parsed once instead of twice.\n- The pop-to-ancestor helper is now fidelity::Path::parent, beside\n  root, child and segments.",
          "timestamp": "2026-10-08T19:10:38+02:00",
          "tree_id": "f964bebd86d8893b558603c04734eedc7288e280",
          "url": "https://github.com/zoosky/yqr/commit/9ee003bfc1886a9b5d47c9436a51ecc4ccc9b3b6"
        },
        "date": 1791479545550,
        "tool": "cargo",
        "benches": [
          {
            "name": "parse/nested_path",
            "value": 452,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "eval_str/field_access",
            "value": 4691,
            "range": "± 23",
            "unit": "ns/iter"
          },
          {
            "name": "eval_str/iterate_100",
            "value": 219357,
            "range": "± 596",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "127824+zoosky@users.noreply.github.com",
            "name": "Zoo Sky",
            "username": "zoosky"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "4e68e29f6b3371e0e6fbe9de732881c8389f2624",
          "message": "feat: del inside a shared anchor follows the anchor rule (f038) (#138)\n\n* feat: del inside a shared anchor follows the anchor rule (f038)\n\nDeleting an entry inside a value an anchor shares was refused as a\nstructure change while the same edit through assignment succeeded.\nOne semantics per mechanism: the splice already landed at the\ndefinition, and since b026 every alias site seeing a definition edit\nis what an anchor means. del(.a.k) on a: &x with b: *x now works, and\nb loses k too.\n\nThe guard is not the assignment rule reused. changes_are_the_assignment\nsees a reflection as a subtree swapping the parent's before-value for\nits after-value, which holds at a plain alias site -- but a << merge\nsite reflects the removal as a larger mapping losing one key (the\ntenants shape: ops holds the merge and its own keys), measured directly\nwhen the corpus case on the production shape refused a first draft\nbuilt on the assignment rule. del gets its own\nchanges_are_the_deletion: a divergent collection is accepted only when\nit is the expected one with exactly the deleted segment removed,\nsurviving entries matching in order, recursively. Any other divergence\nstill refuses, and removing the &name itself while an alias uses it\nkeeps the f036 refusal naming both.\n\nThe measurement found b036, filed and pinned as it behaves: upstream\nspan_at shifts the item spans of an indented block sequence under an\nanchored key, so that one layout's delete stays refused ('source\nlayout is not supported') while the same-column layout works; reads of\nthe shape are correct because the wrong-node guard degrades them to a\ntyped render.\n\ndelete.rs crossed the 500-production-line rule with the new guard and\nis split into its directory module: mod.rs keeps the byte arithmetic\n(467 production lines), expected.rs the typed-value yardstick\n(remove_at_path, parent_len, changes_are_the_deletion). Import paths\nare unchanged.\n\nFive new unit tests (alias, merge-site, nested, sequence, equal\nsibling), the b036 pin, and a corpus write case on the production\ntenants shape. The fidelity guide documents the rule.\n\n* fix: apply the f038 code-review findings\n\nSix findings from the PR review; the load-bearing one tightens the\nrelaxed guard.\n\n- The reflection rule no longer excuses the loss of a same-named key\n  anywhere. A divergent site must have lost the exact value the delete\n  removed (a reflection is a copy), and the relaxed rule applies only\n  to documents that contain an alias at all -- an anchor-free document\n  keeps strict equality. Without these, an over-broad splice of the\n  b036 span-defect class that swallowed an unrelated same-named key\n  would have been excused by the name alone; the review's concrete\n  scenario (k: 2 swallowed while k: 1 was deleted) is now a unit test\n  that refuses.\n- The guard's safety comment in mod.rs now says what the relaxed\n  comparison proves in a shared document, instead of claiming every\n  over-broad span diverges.\n- A merge site layering several anchors (<<: [*x, *y]) where the\n  deleted key is inherited from more than one source stays refused by\n  design -- removing it at one definition surfaces the next source's\n  value, a value change rather than a removal. Pinned by a test and\n  recorded in the spec's §3.1.\n- expected.rs gains its inline unit tests (CLAUDE.md testing rule):\n  the acceptance shapes and every refusal branch, including the\n  wrong-value, wrong-key, longer-candidate and value-change cases.\n- The b036 spec filed in this PR cited the pre-split delete.rs path;\n  it now points at delete/mod.rs.\n- The deleted key's Value form is built once per check instead of once\n  per divergent stack frame.",
          "timestamp": "2026-10-08T19:55:11+02:00",
          "tree_id": "ca7e609b54ada2cab763deb1b7a57f47f42a5aa5",
          "url": "https://github.com/zoosky/yqr/commit/4e68e29f6b3371e0e6fbe9de732881c8389f2624"
        },
        "date": 1791482191734,
        "tool": "cargo",
        "benches": [
          {
            "name": "parse/nested_path",
            "value": 317,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "eval_str/field_access",
            "value": 3645,
            "range": "± 88",
            "unit": "ns/iter"
          },
          {
            "name": "eval_str/iterate_100",
            "value": 186591,
            "range": "± 3756",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "127824+zoosky@users.noreply.github.com",
            "name": "Zoo Sky",
            "username": "zoosky"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "cbfec59d4ce9e5d07bdfa8c8a5aa7d14c3bb8b31",
          "message": "feat: override a merged-in key by creating an explicit entry (f025) (#139)\n\n* feat: override a merged-in key by creating an explicit entry (f025)\n\n.c.k = 9, where c inherits k through a << merge, was refused with a\nmessage pointing at the definition. It now creates an explicit k: 9\nentry in c that shadows the inherited value — the missing half of\nb020's remedy, measured unreachable when that bug was filed.\n\nThe decisions the spec left open, now recorded in its §4:\n\n- A bare = is the spelling. The path is the choice: .c.k = 9 asks for\n  exactly c.k to become 9, and the shadow is the only edit that does\n  that and nothing else; .defaults.k = 9 stays the spelling for\n  changing every inheritor. |= follows. Assigning the value the key\n  already inherits is deliberately not a no-op: the shadow decouples\n  the key from the anchor, which is b019's rule given the write it\n  was waiting for.\n- The entry goes where every new key goes: the engine's typed\n  insertion places and spells it.\n- The merge-only mapping is yqr's splice. Upstream's insertion still\n  refuses it on 0.0.56 and its fragment set cannot express the edit\n  (three variants measured); yqr splices one placeholder line —\n  null, or {} / [] for a collection value, so the follow-up write\n  replaces like with like — committed only when the re-parse is the\n  original with exactly the shadow added, then the ordinary\n  assignment lets the engine spell the real value, the f036 division\n  of labor. The engine's merge-only refusal wording is pinned.\n\nWhat stays refused: a parent reached through an alias (c: *m), where\nan explicit entry cannot exist without rewriting the alias into a\nblock; the refusal names the definition route. Detection is the\nborrow machinery, not a byte test — get on an alias returns the\nanchor's bytes (the b035 class). The alias-valued entry itself keeps\nb019's refusal.\n\nThe collection-over-scalar guard learns the distinction through a new\nseam method (key_is_inherited): an inherited key is shadowed, not\nreplaced, so comparing the new value against a value the mapping does\nnot own does not apply.\n\nTests: eight unit tests in the new write/shadow.rs including CRLF,\nmissing final newline, quoting via the engine, and the pinned\nrefusal marker; the b019/b020 pins across tests/cli.rs and both\ncorpus tables flipped to the override behaviour; the refusal\natomicity case repointed at the alias-valued global.ops. The\nfidelity guide documents both edits with captured output; b020's\nspec records the follow-through.\n\n* fix: apply the f025 code-review findings\n\nNine findings; the fixes generalize the feature.\n\n- Insertion inside a value an alias shares follows the anchor rule\n  instead of forwarding the engine's API advice: the shared-value\n  refusal routes to the same splice, and the proof accepts the\n  insertion reflected at every alias site -- the mirror of f038's\n  deletion rule. '.orig.c.k = 9' under 'orig: &o ... copy: *o' now\n  writes at the definition and the copy sees it.\n- insert_key routes through the same machinery, so a brand-new key\n  lands in a merge-only mapping too (previously refused with 'use\n  set with a fragment instead'), with yqr's wording and the\n  integrity check it lacked. A flow-shaped merge mapping takes the\n  engine's own insertion, measured working and pinned.\n- The sequence-item shape ('- <<: *m', the docker-compose idiom) is\n  spliceable: the indent derivation consumes item markers and\n  continues at the key column.\n- The proof is rebuilt as path-anchored and order-sensitive: the\n  shadow is accepted only at the parent path (its typed-view\n  position is the engine's merge ordering: own entries first) or as\n  a reflection of a path prefix, and sibling order is compared\n  exactly, which Value's order-insensitive mapping equality would\n  not. A shadow landing one block out changes a sibling's entry\n  count and refuses.\n- The borrowed-parent refusal names both mechanisms (<< merge or\n  alias); the splice route's flow spelling of a collection override\n  is pinned and recorded in the spec as the placeholder's doing; the\n  no-final-newline splice takes the nearest preceding line's\n  terminator so a mixed-ending file is not made worse at the edit\n  site.\n- The inherited-key span walk in the no-op guard runs only when the\n  collection-over-scalar rule would fire.\n\nSix tests added, one flipped to pin the flow insertion; the spec's\nnew §6 records the round.",
          "timestamp": "2026-10-08T20:37:35+02:00",
          "tree_id": "8eac6bec9559d7e14104c5d4e7e20a58882db8e8",
          "url": "https://github.com/zoosky/yqr/commit/cbfec59d4ce9e5d07bdfa8c8a5aa7d14c3bb8b31"
        },
        "date": 1791484752924,
        "tool": "cargo",
        "benches": [
          {
            "name": "parse/nested_path",
            "value": 591,
            "range": "± 9",
            "unit": "ns/iter"
          },
          {
            "name": "eval_str/field_access",
            "value": 6147,
            "range": "± 26",
            "unit": "ns/iter"
          },
          {
            "name": "eval_str/iterate_100",
            "value": 293224,
            "range": "± 2251",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "127824+zoosky@users.noreply.github.com",
            "name": "Zoo Sky",
            "username": "zoosky"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "2bd3accab2283ea015de4f0dc41d75c6d8c18cf5",
          "message": "chore: release v0.9.0 (#141)\n\n* chore: release v0.9.0\n\nSchema validation with source positions (f040), the merged-key\noverride (f025) and del inside a shared anchor (f038), on noyalib\n0.0.56. Minor bump per the pre-1.0 rule: the validate::Code enum\ngained three variants and two write refusals became writes.\n\nThe comparison page's validate row gains the --schema half, verified\nagainst this build rather than re-asserted (yqr-m001 §3).\n\n* docs: release-time re-measure of the jq guide, and --schema in llms.txt\n\nThe from-jq page carries its own re-measure rule; every console block\nwas re-run against the v0.9.0 build and every output held, so only\nthe measured-version notes move. The 'what jq cannot do' section\ngains the merged-key override with captured output: anchors are bytes\njq's data model never sees, and since f025 the inheritance they\ncreate is editable per mapping.\n\nllms.txt's invoke synopsis gains --schema, which the release added to\nvalidate.",
          "timestamp": "2026-10-08T22:03:03+02:00",
          "tree_id": "6910e0f5c75bbb234459fdeb4aa091b0ec0b7f5f",
          "url": "https://github.com/zoosky/yqr/commit/2bd3accab2283ea015de4f0dc41d75c6d8c18cf5"
        },
        "date": 1791489884808,
        "tool": "cargo",
        "benches": [
          {
            "name": "parse/nested_path",
            "value": 590,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "eval_str/field_access",
            "value": 6179,
            "range": "± 32",
            "unit": "ns/iter"
          },
          {
            "name": "eval_str/iterate_100",
            "value": 292964,
            "range": "± 1194",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "127824+zoosky@users.noreply.github.com",
            "name": "Zoo Sky",
            "username": "zoosky"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "5635b9993e769d3cc0beb452fb2a28902c3717fc",
          "message": "docs: post-release review fixes, measured on v0.9.0 (#142)\n\nThe release-commit review returned eight findings; all are applied,\nand every console-block claim they touch was re-run against the\nv0.9.0 binary rather than re-asserted.\n\n- README documents --schema (usage line, a validate example, the\n  Y103 and Y201-Y203 rows the code table was missing, and the exit\n  paragraph), so the page cargo publish ships is accurate.\n- The kubernetes guide drops the b032 limitation bullet: the shipped\n  binary writes the key above the comment (verified on the bullet's\n  own example), since noyalib 0.0.44. Its console blocks were all\n  re-run on v0.9.0 and held.\n- The changelog's minor-bump rationale separates the two reasons:\n  refusals-became-writes changes exit codes (5 to 0); the Code enum\n  variants break exhaustive matches and change no exit code. The\n  GitHub release notes are re-published from the corrected section.\n- compare/yq.md's record is one coherent claim again: every yqr\n  command re-run on v0.9.0 and held (diff alignment, anchors round\n  trip, Y101, the one-shape edits, swap); the yq outputs stand as\n  measured, per the page's own rule.\n- validate.md's blocks were all re-run on v0.9.0; the no-input usage\n  error now quotes its full output, clap's usage lines included,\n  which the page had silently truncated.\n- from-jq.md shows the anchored.yaml fixture before using it, like\n  every other example on the page.\n- llms.txt's flag list explains --strict and --schema and the exit\n  list gains 2, so the self-contained synopsis is self-contained.\n- A new black-box test pins the class: every long flag the binary's\n  help advertises must be named in README and the llms block, and\n  every code in the registry must be in README's table, so the next\n  flag addition fails a test instead of shipping stale prose.",
          "timestamp": "2026-10-09T07:35:23+02:00",
          "tree_id": "b33d9a7afe38e1e85636ce5fd3e89f474e7b4241",
          "url": "https://github.com/zoosky/yqr/commit/5635b9993e769d3cc0beb452fb2a28902c3717fc"
        },
        "date": 1791524220417,
        "tool": "cargo",
        "benches": [
          {
            "name": "parse/nested_path",
            "value": 555,
            "range": "± 13",
            "unit": "ns/iter"
          },
          {
            "name": "eval_str/field_access",
            "value": 6220,
            "range": "± 34",
            "unit": "ns/iter"
          },
          {
            "name": "eval_str/iterate_100",
            "value": 289454,
            "range": "± 3685",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "127824+zoosky@users.noreply.github.com",
            "name": "Zoo Sky",
            "username": "zoosky"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "98a51450ce5ac0536c0c5d7fb359c855968e6710",
          "message": "feat: adopt noyalib 0.0.57 — both open engine bugs close (f043) (#145)\n\nThe release carries yqr's own noyalib#475 and #477, closing b036 and\nb035. Six pinned expectations flipped, each as its bug spec\npredicted: the anchored indented sequence's item deletes (and the\nalias shows the removal, the f038 rule); a scalar at a direct alias\nentry or item replaces the *name token in every layout the b019\nfloor rule guards; an equal value stays a no-op keeping the\nreference, the engine's documented rule and deliberately the\nopposite call from f025's merged-key shadow (the merge case creates\nan entry that did not exist, the alias case would destroy spelling\nthat does); and through-alias paths keep an accurate refusal.\n\nOne yqr change rode the bump: the block delete delegates an\nalias-valued entry to upstream remove — the Borrowed::Value\ndiscriminator fires only when the addressed value IS the reference,\nkeeping the through-alias anchor-rule path untouched — and f036's\nremoved-anchor refusal names remedies that run (assign over the\nreference, or del its entry), with a test that runs one.\n\nThe release's six fuzzing-driven parse changes moved nothing yqr\npins: every suite passed with no expectation moved beyond the six\nabove (f043 §3).",
          "timestamp": "2026-10-09T15:46:38+02:00",
          "tree_id": "a73acb4de7aabb0a70902bd19fceb570379ef180",
          "url": "https://github.com/zoosky/yqr/commit/98a51450ce5ac0536c0c5d7fb359c855968e6710"
        },
        "date": 1791553680519,
        "tool": "cargo",
        "benches": [
          {
            "name": "parse/nested_path",
            "value": 313,
            "range": "± 9",
            "unit": "ns/iter"
          },
          {
            "name": "eval_str/field_access",
            "value": 3766,
            "range": "± 117",
            "unit": "ns/iter"
          },
          {
            "name": "eval_str/iterate_100",
            "value": 192281,
            "range": "± 3616",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "127824+zoosky@users.noreply.github.com",
            "name": "Zoo Sky",
            "username": "zoosky"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "7aff85be2bafbf31b72c1333733097ccc37ce4ca",
          "message": "chore: release v0.10.0 (#147)\n\n* chore(deps): cargo update, 29 compatible bumps, audit clean\n\nRoutine refresh ahead of the release: clap 4.6.7, noyalib's\ndependents and the rest of the tree at the latest 1.97-compatible\nversions. The full suite passes with no expectation moved, and\ncargo audit is clean on the refreshed lockfile.\n\n* chore: release v0.10.0\n\nThe changelog's Unreleased section becomes 0.10.0, dated today, with a\nlead paragraph naming the release: entries whose value is an alias\nreference can be deleted and overwritten, the last byte of YAML yqr\ncould not edit. Minor, not patch -- two refusals became writes, so\nexit 5 on those filters is now exit 0 and an edited file.\n\nThe docs move with it, measured rather than re-asserted:\n\n- README: the structural-delete bullet still described the pre-f016\n  refusals (sole-entry, flow item); it now states what ships. A new\n  bullet covers editing anchors and aliases from both sides, and the\n  refusals bullet names the through-alias write as the remaining\n  refusal class.\n- guide/fidelity: a passage on editing the alias-valued entry itself,\n  outputs captured from this build; the through-alias refusal's\n  captured message gains the mechanism-neutral wording it has had\n  since the f025 review -- caught by re-running the block.\n- kubernetes frontmatter: the measurement note still said v0.8.0 and\n  pointed at a b032 bullet that PR #142 removed; both corrected.\n- Every measured page re-run against v0.10.0: kubernetes (27 direct,\n  13 known replay artifacts hand-checked, same set as the v0.9.0\n  run), validate 20/20, fidelity 13 driver plus 4 fixture blocks by\n  hand, compare/yq and from-jq full sets. No output moved except the\n  one stale refusal message above.\n\nVersion stamps: Cargo.toml, Cargo.lock, the JSON-LD softwareVersion.\nlocal-ci green (fmt, clippy, build, test x2, bench compile, doc,\npackage contents, audit); accent build warning-free and validate\nclean.",
          "timestamp": "2026-10-09T16:24:18+02:00",
          "tree_id": "0d4013507c04fbefc10214f8cacef256f29abb75",
          "url": "https://github.com/zoosky/yqr/commit/7aff85be2bafbf31b72c1333733097ccc37ce4ca"
        },
        "date": 1791555988290,
        "tool": "cargo",
        "benches": [
          {
            "name": "parse/nested_path",
            "value": 576,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "eval_str/field_access",
            "value": 6547,
            "range": "± 42",
            "unit": "ns/iter"
          },
          {
            "name": "eval_str/iterate_100",
            "value": 302736,
            "range": "± 4231",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "127824+zoosky@users.noreply.github.com",
            "name": "Zoo Sky",
            "username": "zoosky"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "7ec536bbce83efcf766ea73a79a3a5a478e131fe",
          "message": "feat: binary releases and Homebrew, the three-target set via dist (f044) (#148)\n\n* feat: binary releases and Homebrew, the three-target set via dist (f044)\n\nCloses m001 $5.1, open since v0.1.0: releases carried no binaries, so\nevery install needed a Rust toolchain. From the next version tag on,\nrelease.yml -- generated and owned by dist 0.33.0, configured in\nCargo.toml -- builds aarch64-apple-darwin, x86_64-apple-darwin and\nx86_64-unknown-linux-musl, attaches tar.xz archives with SHA-256\nchecksums and a curl|sh installer, creates the GitHub release from the\nmatching changelog section, and pushes a generated formula to\nzoosky/homebrew-tap (created alongside this change).\n\nThe three targets are the minimal set that makes brew install work\neverywhere Homebrew runs: both Mac architectures, and musl so one\nstatic Linux binary has no glibc floor. ARM Linux and Windows wait for\na request. cargo publish is untouched: no crates.io job is configured,\nso it stays the separately authorized manual step (m004).\n\nMeasured before merge: dist plan names the full asset set; the\nhost-target archive builds locally and its binary evaluates a filter.\nThe end-to-end proof is the next release's own run (f044 $6), which\nneeds the HOMEBREW_TAP_TOKEN secret on this repo first.\n\nREADME documents the new install paths dated from the next release;\nthe site home page follows with the first binary release so the\ndeployed site never advertises a command that fails. m001 $3 and the\nAGENT.md workflow summary describe the new flow: tag push triggers the\nrelease build, and gh release create is no longer run by hand.\n\n* feat: release.sh, the mechanical half of a release in two phases\n\nprepare X.Y.Z rolls the changelog, bumps the three version stamps,\nrefreshes the lockfile, runs the full local gate, and opens the\nrelease PR; tag X.Y.Z, after that PR merges, tags the release commit\nand pushes the tag for release.yml to take over. --dry-run prints the\nmutating commands.\n\nThe split is where review and merge sit, and the refusals are the\npoint: dirty tree, off main, behind origin, an empty [Unreleased]\nsection, a version that is not an increase, or a tag that already\nexists each stop the run before anything moves. The editorial work\nstays human -- the changelog lead, the version choice, the docs\nre-measure -- and the script never runs cargo publish (m004).\n\nm001 section 3 documents it; shellcheck clean; failure paths\nexercised by hand.\n\n* fix: six review findings on the release machinery\n\n- release.sh tag now finds the 'chore: release vX.Y.Z' commit on main\n  by subject and tags that commit, never bare HEAD, so a feature PR\n  merged after the release PR cannot be swept into the release; it\n  says so when HEAD has moved on.\n- The tag-exists guard asks origin (git ls-remote) in both phases, not\n  just the local tag store, so a tag published from another machine is\n  caught before a divergent local tag is created.\n- prepare branches before touching any file: a red gate or a failed\n  push now strands its edits on the release branch, never on main.\n- The tap committer is the github-actions bot, not dist's hardcoded\n  'axo bot <admin+bot@axo.dev>': dist 0.33 has no config knob for it,\n  so regeneration goes through dist-regen.sh, which runs dist init and\n  re-applies the override, failing loudly if it stops taking. m001 and\n  the AGENT.md workflow summary point at the script.\n- The README's install code block opens with its availability line, so\n  what people copy carries the caveat that the prose held.\n- release.sh no longer prints internal spec IDs; the references moved\n  into comments (rule 19).\n\nshellcheck clean on both scripts.\n\n* fix: dist's consistency check accepts the committer override\n\nThe plan job failed on the patched workflow: dist verifies release.yml\nagainst what it would generate, and the committer override is a\ndeliberate difference. allow-dirty = [\"ci\"] records that the file is\nintentionally edited; because dist also refuses to regenerate an\nallow-dirty file, dist-regen.sh lifts the line for the regeneration,\nrestores it after, and now ends by running dist plan itself so a\nregeneration that would fail CI fails on the spot instead. Notes live\nabove the metadata section: dist init rewrites comments inside it.\n\n* docs(specs): m001 records the allow-dirty rationale and dist's rewrite behavior\n\ndist init rewrites its Cargo.toml blocks wholesale, comments included,\nso the explanation for allow-dirty could not live next to the line it\nexplains; it lives in m001 and dist-regen.sh instead.",
          "timestamp": "2026-10-09T21:27:15+02:00",
          "tree_id": "52d3d7d3636428dc75c659033c6dd76b8a75b518",
          "url": "https://github.com/zoosky/yqr/commit/7ec536bbce83efcf766ea73a79a3a5a478e131fe"
        },
        "date": 1791574131341,
        "tool": "cargo",
        "benches": [
          {
            "name": "parse/nested_path",
            "value": 569,
            "range": "± 23",
            "unit": "ns/iter"
          },
          {
            "name": "eval_str/field_access",
            "value": 6441,
            "range": "± 93",
            "unit": "ns/iter"
          },
          {
            "name": "eval_str/iterate_100",
            "value": 298835,
            "range": "± 6565",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "127824+zoosky@users.noreply.github.com",
            "name": "Zoo Sky",
            "username": "zoosky"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "5a8dcd54117d26f46e301c471858e039ab103bba",
          "message": "chore: release v0.11.0 (#149)\n\n* chore: release v0.11.0\n\n* docs: lead paragraph for the 0.11.0 changelog section",
          "timestamp": "2026-10-09T22:08:13+02:00",
          "tree_id": "453b0d033042919a7c538ea95efaf78a0d57b46f",
          "url": "https://github.com/zoosky/yqr/commit/5a8dcd54117d26f46e301c471858e039ab103bba"
        },
        "date": 1791576590608,
        "tool": "cargo",
        "benches": [
          {
            "name": "parse/nested_path",
            "value": 570,
            "range": "± 26",
            "unit": "ns/iter"
          },
          {
            "name": "eval_str/field_access",
            "value": 6473,
            "range": "± 50",
            "unit": "ns/iter"
          },
          {
            "name": "eval_str/iterate_100",
            "value": 300634,
            "range": "± 3121",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "127824+zoosky@users.noreply.github.com",
            "name": "Zoo Sky",
            "username": "zoosky"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "f8951810b394da91dfacc45970a4f4ad5bf9be63",
          "message": "chore: adopt noyalib 0.0.58, a hardening release that moves nothing (f045) (#158)\n\nOne lockfile package moves. The release hardens the parser, CST and\nloader boundaries (CST edits re-parse under the document's own\nconfiguration, policy checks on parses and edits), locates typed\ndeserialization errors, and raises the family MSRV to 1.89 - all on\npaths yqr does not call or already satisfies. All 621 tests pass with\nzero pinned expectations flipped; local-ci.sh clean.",
          "timestamp": "2026-11-06T22:43:14+01:00",
          "tree_id": "6ccf1fe488c134ab48aec437d6585216c8acfc51",
          "url": "https://github.com/zoosky/yqr/commit/f8951810b394da91dfacc45970a4f4ad5bf9be63"
        },
        "date": 1794001527222,
        "tool": "cargo",
        "benches": [
          {
            "name": "parse/nested_path",
            "value": 546,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "eval_str/field_access",
            "value": 5935,
            "range": "± 215",
            "unit": "ns/iter"
          },
          {
            "name": "eval_str/iterate_100",
            "value": 291980,
            "range": "± 5806",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "5413b992f7a1ab1918a2dd50477d8ca5222b3331",
          "message": "chore(deps): update rust crate serde_json to v1.0.154 (#155)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-11-06T22:50:54+01:00",
          "tree_id": "dfe11fa57a7ec66e8598807a90f5d2b65c459390",
          "url": "https://github.com/zoosky/yqr/commit/5413b992f7a1ab1918a2dd50477d8ca5222b3331"
        },
        "date": 1794001961245,
        "tool": "cargo",
        "benches": [
          {
            "name": "parse/nested_path",
            "value": 563,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "eval_str/field_access",
            "value": 5951,
            "range": "± 44",
            "unit": "ns/iter"
          },
          {
            "name": "eval_str/iterate_100",
            "value": 286485,
            "range": "± 1009",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "127824+zoosky@users.noreply.github.com",
            "name": "Zoo Sky",
            "username": "zoosky"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "a583f9e9fbcdffe70afbfe3a54f4b01a5f5e62d3",
          "message": "chore: pin the Rust toolchain at 1.99.1, MSRV 1.99 (#164)\n\nThe toolchain pin, both workflow installs, the README build note and\nAGENT.md move from 1.97.1; rust-version moves from 1.97. The full gate\npasses on 1.99.1 with no code change: no new clippy lint fires and\nevery test is unchanged. Consumers on an older toolchain keep resolving\nearlier yqr releases through cargo's MSRV-aware resolver.",
          "timestamp": "2026-11-06T23:30:07+01:00",
          "tree_id": "83dda665e7482227ac766b03e19e04c8bd659294",
          "url": "https://github.com/zoosky/yqr/commit/a583f9e9fbcdffe70afbfe3a54f4b01a5f5e62d3"
        },
        "date": 1794004309604,
        "tool": "cargo",
        "benches": [
          {
            "name": "parse/nested_path",
            "value": 279,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "eval_str/field_access",
            "value": 3189,
            "range": "± 70",
            "unit": "ns/iter"
          },
          {
            "name": "eval_str/iterate_100",
            "value": 173573,
            "range": "± 3303",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "238377095ea6007b63694cd51e8f784cf3ea6d73",
          "message": "fix(deps): update rust crate jsonschema to 0.60 (#166)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-11-06T23:44:48+01:00",
          "tree_id": "9314368b58596ce01809f03fb9469ffdfb38cd5e",
          "url": "https://github.com/zoosky/yqr/commit/238377095ea6007b63694cd51e8f784cf3ea6d73"
        },
        "date": 1794005225618,
        "tool": "cargo",
        "benches": [
          {
            "name": "parse/nested_path",
            "value": 534,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "eval_str/field_access",
            "value": 5638,
            "range": "± 54",
            "unit": "ns/iter"
          },
          {
            "name": "eval_str/iterate_100",
            "value": 274386,
            "range": "± 1766",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "127824+zoosky@users.noreply.github.com",
            "name": "Zoo Sky",
            "username": "zoosky"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "b5c6c5604b93e4dbadd7a80ed49a7388d09796b7",
          "message": "feat: put the CLI's dependencies behind a default-on cli cargo feature (#167)\n\nclap and its proc-macro stack were unconditional dependencies, but only\nthe binary uses them. A cli feature, on by default, keeps cargo install\nand every existing workflow unchanged while a library consumer building\nwith default-features = false skips the whole stack. The quality gates\nenforce a clap-free no-default-features lib graph, docs.rs builds all\nfeatures, and the home page documents the library path.",
          "timestamp": "2026-11-06T23:59:57+01:00",
          "tree_id": "a080ea38d523738cf89b84e77725b6c747bc970d",
          "url": "https://github.com/zoosky/yqr/commit/b5c6c5604b93e4dbadd7a80ed49a7388d09796b7"
        },
        "date": 1794006079897,
        "tool": "cargo",
        "benches": [
          {
            "name": "parse/nested_path",
            "value": 417,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "eval_str/field_access",
            "value": 4313,
            "range": "± 101",
            "unit": "ns/iter"
          },
          {
            "name": "eval_str/iterate_100",
            "value": 212828,
            "range": "± 1148",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "127824+zoosky@users.noreply.github.com",
            "name": "Zoo Sky",
            "username": "zoosky"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "55b7e5adea14df388a54db7462267aa223fe98f5",
          "message": "feat: put JSON Schema validation behind a default-on schema cargo feature (#170)\n\njsonschema is the heaviest slice of the lib's dependency graph. A\nschema feature, on by default and implied by cli, lets a minimal build\nleave the whole stack out while keeping the full YAML-correctness\nverdict: check_str stays unconditional, check and the Schema type are\ngated whole so no build sees a different arity. The no-default lib\nresolves to 17 crates; the editor-profile wasm shim measures 344 KiB\nagainst 2.31 MiB with schema. The quality gates lint and test the\nno-default lib, compile the schema-only profile, and refuse gated\ndependencies in the minimal graph.",
          "timestamp": "2026-11-07T00:12:19+01:00",
          "tree_id": "a662a83f6442e384700b6595b58aaeb4fdf7d4e4",
          "url": "https://github.com/zoosky/yqr/commit/55b7e5adea14df388a54db7462267aa223fe98f5"
        },
        "date": 1794006821202,
        "tool": "cargo",
        "benches": [
          {
            "name": "parse/nested_path",
            "value": 308,
            "range": "± 12",
            "unit": "ns/iter"
          },
          {
            "name": "eval_str/field_access",
            "value": 3345,
            "range": "± 123",
            "unit": "ns/iter"
          },
          {
            "name": "eval_str/iterate_100",
            "value": 179195,
            "range": "± 3787",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "127824+zoosky@users.noreply.github.com",
            "name": "Zoo Sky",
            "username": "zoosky"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "202d592685d3dc377723472f812b45a44eae4285",
          "message": "feat: serializable diagnostics and filter-error spans (#171)\n\nvalidate::Diagnostic carries the byte offset of its position beside\nline/column, and filter lex/parse errors carry the byte span of the\noffending token through FilterError and YqrError::span(), tracked as\ncharacter ranges in the lexer and converted only on the error path. An\nopt-in serde feature derives Serialize on these non_exhaustive output\ntypes, with Code as its stable string. Rendered CLI output is\nbyte-identical; parser.rs and validate's diagnostic types are split\nunder the 500-line module rule; the quality gates compile the serde\neditor profile. Breaking library API change recorded for the next\nminor.",
          "timestamp": "2026-11-07T00:36:06+01:00",
          "tree_id": "b7843807c14457a8b45e4439a005f3156a1e3fb2",
          "url": "https://github.com/zoosky/yqr/commit/202d592685d3dc377723472f812b45a44eae4285"
        },
        "date": 1794008247612,
        "tool": "cargo",
        "benches": [
          {
            "name": "parse/nested_path",
            "value": 303,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "eval_str/field_access",
            "value": 3158,
            "range": "± 50",
            "unit": "ns/iter"
          },
          {
            "name": "eval_str/iterate_100",
            "value": 177420,
            "range": "± 1818",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "127824+zoosky@users.noreply.github.com",
            "name": "Zoo Sky",
            "username": "zoosky"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "69420ce621d8fc3a9a15611b52d7484239df515e",
          "message": "feat: wasm target support -- a CI lane and the yqr-wasm bindings crate (#172)\n\nThe lib compiled for wasm32-unknown-unknown by accident; now it is a\ncontract. CI checks the target for three editor-relevant feature\nstates on every PR, and the yqr-wasm workspace crate (publish = false)\nexposes eval, fidelityRun (via the new fidelity::run_program), and\nvalidate, with values and diagnostics as plain JS data and errors as\nstructured {kind, message, span} objects. Integers past JS's safe\nrange and non-string mapping keys are refused, not corrupted. Seven\nsmoke tests run in Node's wasm runtime; the optimized module measures\n676,767 bytes against a pinned-toolchain 900,000-byte CI ceiling, with\nwasm-pack pinned at v0.15.1.",
          "timestamp": "2026-11-07T00:56:34+01:00",
          "tree_id": "763b61c7426f5887e14953c745eac6c8da1000fb",
          "url": "https://github.com/zoosky/yqr/commit/69420ce621d8fc3a9a15611b52d7484239df515e"
        },
        "date": 1794009488999,
        "tool": "cargo",
        "benches": [
          {
            "name": "parse/nested_path",
            "value": 574,
            "range": "± 8",
            "unit": "ns/iter"
          },
          {
            "name": "eval_str/field_access",
            "value": 5874,
            "range": "± 38",
            "unit": "ns/iter"
          },
          {
            "name": "eval_str/iterate_100",
            "value": 273101,
            "range": "± 5635",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "127824+zoosky@users.noreply.github.com",
            "name": "Zoo Sky",
            "username": "zoosky"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "f429ce3a06f378a750bf884f795fc8366f900416",
          "message": "feat: a typed edit API -- one editor for accentcms and the browser (#173)\n\nyqr::edit lets hosts compose edits as data: a Path of typed key/index\nsegments, ops for set, remove, rename, append, and head-comment\nwrites, and apply_all running a change set through the same guarded,\nbyte-preserving write tier the CLI uses. Set creates missing mapping\nlevels (refusing on multi-document streams where that could clobber a\nlater document) and creates the document on contentless input; an\nempty change set returns the input byte-identical; the first refusal\nnames the op index. Ops and Value are two-way serializable behind the\nserde feature and cross the wasm boundary through applyAll. accent's\nf336 editor contract suite is ported as the acceptance floor; the\nscalar-to-collection re-shape is filed as yqr-f051.",
          "timestamp": "2026-11-07T01:16:48+01:00",
          "tree_id": "7fe3d8ff6eab8c28f04829e99a954accc638958d",
          "url": "https://github.com/zoosky/yqr/commit/f429ce3a06f378a750bf884f795fc8366f900416"
        },
        "date": 1794010707216,
        "tool": "cargo",
        "benches": [
          {
            "name": "parse/nested_path",
            "value": 583,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "eval_str/field_access",
            "value": 5892,
            "range": "± 55",
            "unit": "ns/iter"
          },
          {
            "name": "eval_str/iterate_100",
            "value": 279271,
            "range": "± 2041",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "127824+zoosky@users.noreply.github.com",
            "name": "Zoo Sky",
            "username": "zoosky"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "3a8485a3e5dd67bf2dd1cd6456ec68da8c27c4a1",
          "message": "feat: attach the yqr-wasm package to releases; correct the playground's embedder pitch (#182)\n\nTwo changes from the npm-release question, decided in yqr-k003 s7:\n\n- Each release now attaches yqr-wasm-pkg.tar.gz (module, JS glue,\n  .d.ts, package.json under one directory) plus its .sha256, built by\n  .github/scripts/wasm-pkg-tarball.sh as a dist extra-artifact.\n  release.yml is unchanged: dist reads the config at build time and its\n  PR plan step validates it. npm is deferred until an embedder exists;\n  the spec records the triggers.\n- The playground page claimed the bindings crate was published; it is\n  not (publish = false). It now says the module is built from the crate\n  in the repository and points at the release artifact.\n\nyqr-m001 s2.5 and the AGENT.md release summary record the new artifact.",
          "timestamp": "2026-11-07T11:11:13+01:00",
          "tree_id": "1da53d2be89f2e7b587028023a94c02a500b063b",
          "url": "https://github.com/zoosky/yqr/commit/3a8485a3e5dd67bf2dd1cd6456ec68da8c27c4a1"
        },
        "date": 1794046367647,
        "tool": "cargo",
        "benches": [
          {
            "name": "parse/nested_path",
            "value": 575,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "eval_str/field_access",
            "value": 5802,
            "range": "± 38",
            "unit": "ns/iter"
          },
          {
            "name": "eval_str/iterate_100",
            "value": 272867,
            "range": "± 1977",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "127824+zoosky@users.noreply.github.com",
            "name": "Zoo Sky",
            "username": "zoosky"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "e2b74d6f1bdc0f3056dcc62ea6197775f2dd973b",
          "message": "chore: release v0.12.0 (#185)",
          "timestamp": "2026-11-07T11:20:43+01:00",
          "tree_id": "d3921bd43f800ac474ea94bcfdc5eb524acee83e",
          "url": "https://github.com/zoosky/yqr/commit/e2b74d6f1bdc0f3056dcc62ea6197775f2dd973b"
        },
        "date": 1794046942904,
        "tool": "cargo",
        "benches": [
          {
            "name": "parse/nested_path",
            "value": 521,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "eval_str/field_access",
            "value": 5073,
            "range": "± 42",
            "unit": "ns/iter"
          },
          {
            "name": "eval_str/iterate_100",
            "value": 266820,
            "range": "± 1978",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "127824+zoosky@users.noreply.github.com",
            "name": "Zoo Sky",
            "username": "zoosky"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "b484fc943db07eee4656ed7d3fa704cf8247128e",
          "message": "fix: pin the ARM macOS release runner to macos-15 (#186)\n\nGitHub retired the macos-14 image dist defaults to for\naarch64-apple-darwin: the v0.12.0 tag run was cancelled in 1s with\n'The configuration macos-14-arm64-us-default is not supported' before\nany release was created. Pin the target via\nworkspace.metadata.dist.github-custom-runners; dist computes the\nrunner matrix at run time, so the regenerated release.yml is\nbyte-identical.",
          "timestamp": "2026-11-07T11:29:00+01:00",
          "tree_id": "c89e5c3c7321bd8c3caad4851e95a7ac947b16d0",
          "url": "https://github.com/zoosky/yqr/commit/b484fc943db07eee4656ed7d3fa704cf8247128e"
        },
        "date": 1794047418953,
        "tool": "cargo",
        "benches": [
          {
            "name": "parse/nested_path",
            "value": 310,
            "range": "± 12",
            "unit": "ns/iter"
          },
          {
            "name": "eval_str/field_access",
            "value": 3163,
            "range": "± 45",
            "unit": "ns/iter"
          },
          {
            "name": "eval_str/iterate_100",
            "value": 171745,
            "range": "± 1554",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "33aecd7ce9e2154d3fddcfe373e3ed54df90f381",
          "message": "chore(deps): update actions/cache action to v6 (#168)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-11-07T15:01:03+01:00",
          "tree_id": "9f6d55faa644084f4c08a5bfe93afb8d19fae76e",
          "url": "https://github.com/zoosky/yqr/commit/33aecd7ce9e2154d3fddcfe373e3ed54df90f381"
        },
        "date": 1794060163143,
        "tool": "cargo",
        "benches": [
          {
            "name": "parse/nested_path",
            "value": 593,
            "range": "± 15",
            "unit": "ns/iter"
          },
          {
            "name": "eval_str/field_access",
            "value": 5658,
            "range": "± 30",
            "unit": "ns/iter"
          },
          {
            "name": "eval_str/iterate_100",
            "value": 268800,
            "range": "± 1672",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "1cc3281b3461f840cb3250447c3201c6be522295",
          "message": "chore(deps): update actions/checkout action to v7 (#169)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-11-07T15:01:22+01:00",
          "tree_id": "c942293dfa2fe92cebcf859e3fcf59f8ca9ab47e",
          "url": "https://github.com/zoosky/yqr/commit/1cc3281b3461f840cb3250447c3201c6be522295"
        },
        "date": 1794060181192,
        "tool": "cargo",
        "benches": [
          {
            "name": "parse/nested_path",
            "value": 585,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "eval_str/field_access",
            "value": 5886,
            "range": "± 48",
            "unit": "ns/iter"
          },
          {
            "name": "eval_str/iterate_100",
            "value": 279768,
            "range": "± 10162",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "127824+zoosky@users.noreply.github.com",
            "name": "Zoo Sky",
            "username": "zoosky"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "e01c9cbba9df4d53941c524b67d2f20349669b17",
          "message": "chore: move the release workflow's global runner to ubuntu-26.04 (#188)\n\nRenovate proposed the bump by hand-editing the dist-generated\nrelease.yml (#177), which the next dist-regen.sh run would silently\nrevert. Set it instead through the github-custom-runners global knob\nin Cargo.toml and regenerate: the emitted release.yml is byte-identical\nto Renovate's proposal, and future regens keep it.\n\nCo-authored-by: Claude Fable 5 <noreply@anthropic.com>",
          "timestamp": "2026-11-07T15:03:36+01:00",
          "tree_id": "c98dd7fef35939fffee032df8120d64a7e2b7ff8",
          "url": "https://github.com/zoosky/yqr/commit/e01c9cbba9df4d53941c524b67d2f20349669b17"
        },
        "date": 1794060314888,
        "tool": "cargo",
        "benches": [
          {
            "name": "parse/nested_path",
            "value": 547,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "eval_str/field_access",
            "value": 5124,
            "range": "± 72",
            "unit": "ns/iter"
          },
          {
            "name": "eval_str/iterate_100",
            "value": 273486,
            "range": "± 1270",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "127824+zoosky@users.noreply.github.com",
            "name": "Zoo Sky",
            "username": "zoosky"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "35c52a00ca67053e2b6b32e1de31d1f540a21139",
          "message": "feat: the typed scalar-to-collection re-shape for the edit API (f051) (#190)\n\n* feat: the typed scalar-to-collection re-shape for the edit API\n\nThe engine grows the route (noyalib grow_value, the upstream completion\nof #328): the collection is rendered block one indent step past the key\n(flow inside flow collections), a comment trailing the scalar stays on\nthe key's line, and the candidate must load back as the document with\nexactly the one path replaced before a byte changes.\n\nyqr keeps the policy: write::apply is unchanged and the filter language\nkeeps refusing the crossing, while a crate-internal apply_with carries\na WritePolicy whose one flag routes the refusal in\nset_value_unless_unchanged into the new FidelityWriter::reshape_scalar\n— one engine call plus the tier's integrity checks. Only edit::Op::Set\nopts in, so the wasm applyAll boundary inherits the behavior. Sequence\nitems keep their refusal (Op::Append is the typed route), and a scalar\nmid-path stays refused.\n\naccent's contract test ports into tests/edit_contract.rs, replacing the\none that pinned the refusal; the superseded pin moves to the\nsequence-item site.\n\nVerification pin: noyalib comes from the fork via [patch.crates-io]\n(zoosky/noyalib feat/cst-grow-value, 56d4f2a, tag grow-value-rc.2)\nuntil the upstream PR ships in a crates.io release; this branch does\nnot merge while the patch is in place. See the design section of\nyqr-f051.\n\n* docs: record noyalib PR 505 in the f051 design section\n\n* feat: adopt noyalib 0.0.59, drop the f051 verification pin\n\nThe release carries both upstream contributions from the f051 work:\ngrow_value (noyalib#505, incorporated upstream with authorship\npreserved) and the insert-anchor fix for a sequence-item mapping whose\nonly key sits on the dash line (noyalib#499, yqr's #506). The\n[patch.crates-io] pin comes out, every suite is byte-identical against\nthe release, and the #499 shape gains its own pin in the write tier's\ntests: .servers[0].port = 80 over '- name: web' inserts at the key's\ncolumn, in both the indented and indentless spellings.\n\nf051 is Done; accent's fallback deletion (its f434) waits on the next\nyqr release.",
          "timestamp": "2026-11-09T22:42:56+01:00",
          "tree_id": "28af8fd9bdb332f0c4b365b8001f604f83c1afd0",
          "url": "https://github.com/zoosky/yqr/commit/35c52a00ca67053e2b6b32e1de31d1f540a21139"
        },
        "date": 1794260678815,
        "tool": "cargo",
        "benches": [
          {
            "name": "parse/nested_path",
            "value": 574,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "eval_str/field_access",
            "value": 5797,
            "range": "± 32",
            "unit": "ns/iter"
          },
          {
            "name": "eval_str/iterate_100",
            "value": 274395,
            "range": "± 3717",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "d49e3bf467854059631ad9c380c16aa7661ac2b6",
          "message": "fix(deps): update rust crate jsonschema to 0.61 (#189)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-11-09T22:43:37+01:00",
          "tree_id": "09bc12c26591203576f8bd43b3d5d6fd78373e27",
          "url": "https://github.com/zoosky/yqr/commit/d49e3bf467854059631ad9c380c16aa7661ac2b6"
        },
        "date": 1794260721048,
        "tool": "cargo",
        "benches": [
          {
            "name": "parse/nested_path",
            "value": 429,
            "range": "± 10",
            "unit": "ns/iter"
          },
          {
            "name": "eval_str/field_access",
            "value": 4267,
            "range": "± 37",
            "unit": "ns/iter"
          },
          {
            "name": "eval_str/iterate_100",
            "value": 229153,
            "range": "± 12048",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "127824+zoosky@users.noreply.github.com",
            "name": "Zoo Sky",
            "username": "zoosky"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "8635b7763bd22ae9cd521519c4f0c59d33253383",
          "message": "chore: release v0.13.0 (#192)",
          "timestamp": "2026-11-09T22:54:48+01:00",
          "tree_id": "c30669f64d78737a6e6928d47fad37828def3231",
          "url": "https://github.com/zoosky/yqr/commit/8635b7763bd22ae9cd521519c4f0c59d33253383"
        },
        "date": 1794261370939,
        "tool": "cargo",
        "benches": [
          {
            "name": "parse/nested_path",
            "value": 340,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "eval_str/field_access",
            "value": 3430,
            "range": "± 29",
            "unit": "ns/iter"
          },
          {
            "name": "eval_str/iterate_100",
            "value": 186520,
            "range": "± 3107",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "127824+zoosky@users.noreply.github.com",
            "name": "Zoo Sky",
            "username": "zoosky"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "2bc20d4df77bb8a73031fb53847512088e6df454",
          "message": "chore: release v0.13.1 (#196)",
          "timestamp": "2026-11-11T22:46:39+01:00",
          "tree_id": "7c91be6b45315977c149b8eaad02dc71698c34f4",
          "url": "https://github.com/zoosky/yqr/commit/2bc20d4df77bb8a73031fb53847512088e6df454"
        },
        "date": 1794433742382,
        "tool": "cargo",
        "benches": [
          {
            "name": "parse/nested_path",
            "value": 572,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "eval_str/field_access",
            "value": 5862,
            "range": "± 56",
            "unit": "ns/iter"
          },
          {
            "name": "eval_str/iterate_100",
            "value": 277229,
            "range": "± 1581",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "127824+zoosky@users.noreply.github.com",
            "name": "Zoo Sky",
            "username": "zoosky"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "60f17e35f4730356ad26a4e9956244ab21ea906f",
          "message": "Merge pull request #200 from zoosky/fix/noyalib-0.0.62\n\nfeat: adopt noyalib 0.0.62 (f052)",
          "timestamp": "2026-11-17T23:18:33+01:00",
          "tree_id": "c6d466cee9d0ad0a5bb2824fb5d4151e7dd2daaa",
          "url": "https://github.com/zoosky/yqr/commit/60f17e35f4730356ad26a4e9956244ab21ea906f"
        },
        "date": 1794954024468,
        "tool": "cargo",
        "benches": [
          {
            "name": "parse/nested_path",
            "value": 489,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "eval_str/field_access",
            "value": 4810,
            "range": "± 44",
            "unit": "ns/iter"
          },
          {
            "name": "eval_str/iterate_100",
            "value": 222066,
            "range": "± 2900",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "127824+zoosky@users.noreply.github.com",
            "name": "Zoo Sky",
            "username": "zoosky"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "f676a7f4e3894e3e3f45fee9045196b014658133",
          "message": "Merge pull request #198 from zoosky/renovate/clap-4.x-lockfile\n\nchore(deps): update rust crate clap to v4.6.8",
          "timestamp": "2026-11-17T23:18:56+01:00",
          "tree_id": "b68ce32a7b1e41027f056bc55f9c34a200cd1c22",
          "url": "https://github.com/zoosky/yqr/commit/f676a7f4e3894e3e3f45fee9045196b014658133"
        },
        "date": 1794954070218,
        "tool": "cargo",
        "benches": [
          {
            "name": "parse/nested_path",
            "value": 585,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "eval_str/field_access",
            "value": 6209,
            "range": "± 43",
            "unit": "ns/iter"
          },
          {
            "name": "eval_str/iterate_100",
            "value": 294302,
            "range": "± 3082",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "127824+zoosky@users.noreply.github.com",
            "name": "Zoo Sky",
            "username": "zoosky"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "bc7678c59447404f39d6447d88afee1c9942bce6",
          "message": "Merge pull request #197 from zoosky/renovate/jsonschema-0.x-lockfile\n\nchore(deps): update rust crate jsonschema to v0.61.2",
          "timestamp": "2026-11-17T23:19:06+01:00",
          "tree_id": "c54b3d8131b15a3bcf97931249bcf16ac3be250f",
          "url": "https://github.com/zoosky/yqr/commit/bc7678c59447404f39d6447d88afee1c9942bce6"
        },
        "date": 1794954081373,
        "tool": "cargo",
        "benches": [
          {
            "name": "parse/nested_path",
            "value": 577,
            "range": "± 14",
            "unit": "ns/iter"
          },
          {
            "name": "eval_str/field_access",
            "value": 6320,
            "range": "± 77",
            "unit": "ns/iter"
          },
          {
            "name": "eval_str/iterate_100",
            "value": 308310,
            "range": "± 10896",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "127824+zoosky@users.noreply.github.com",
            "name": "Zoo Sky",
            "username": "zoosky"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "005a794f65fdfb9b6a969b930fa29d78e56117bf",
          "message": "Merge pull request #201 from zoosky/chore/rust-1.100.0\n\nchore: move to the Rust 1.100.0 toolchain",
          "timestamp": "2026-11-17T23:28:34+01:00",
          "tree_id": "48bc590763754c0d390ada2e772efcb81f387432",
          "url": "https://github.com/zoosky/yqr/commit/005a794f65fdfb9b6a969b930fa29d78e56117bf"
        },
        "date": 1794954632683,
        "tool": "cargo",
        "benches": [
          {
            "name": "parse/nested_path",
            "value": 489,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "eval_str/field_access",
            "value": 4764,
            "range": "± 130",
            "unit": "ns/iter"
          },
          {
            "name": "eval_str/iterate_100",
            "value": 226469,
            "range": "± 1956",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "127824+zoosky@users.noreply.github.com",
            "name": "Zoo Sky",
            "username": "zoosky"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "a5a7523e14b2723000fd45c30937703f3be6b7a9",
          "message": "Merge pull request #203 from zoosky/chore/release-v0.14.0\n\nchore: release v0.14.0",
          "timestamp": "2026-11-17T23:40:05+01:00",
          "tree_id": "6e63153026ef1654acb287302fe5b21bd804879d",
          "url": "https://github.com/zoosky/yqr/commit/a5a7523e14b2723000fd45c30937703f3be6b7a9"
        },
        "date": 1794955316076,
        "tool": "cargo",
        "benches": [
          {
            "name": "parse/nested_path",
            "value": 485,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "eval_str/field_access",
            "value": 4771,
            "range": "± 34",
            "unit": "ns/iter"
          },
          {
            "name": "eval_str/iterate_100",
            "value": 230160,
            "range": "± 1689",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "127824+zoosky@users.noreply.github.com",
            "name": "Zoo Sky",
            "username": "zoosky"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "ad87ad58a42b99a7e4e29b09bcce049827b5ca58",
          "message": "chore: release v0.14.1 (#208)\n\nMove to noyalib 0.0.63. It double-quotes an inserted multi-line string\nwith a C1 control, U+FFFE, U+FFFF or a BOM. noyalib 0.0.62 wrote such a\nstring as a block literal that its own parser refuses, so the insert\nfailed with exit 5 (b040, noyalib#533, fixed by noyalib#534).\n\nAdd a unit test that fails on 0.0.62 and passes on 0.0.63. The lockfile\nchanges only noyalib.",
          "timestamp": "2026-11-21T09:28:34+01:00",
          "tree_id": "beba03a05efd902094c0f4d2766ce6864ea70193",
          "url": "https://github.com/zoosky/yqr/commit/ad87ad58a42b99a7e4e29b09bcce049827b5ca58"
        },
        "date": 1795249844828,
        "tool": "cargo",
        "benches": [
          {
            "name": "parse/nested_path",
            "value": 584,
            "range": "± 10",
            "unit": "ns/iter"
          },
          {
            "name": "eval_str/field_access",
            "value": 6252,
            "range": "± 71",
            "unit": "ns/iter"
          },
          {
            "name": "eval_str/iterate_100",
            "value": 292681,
            "range": "± 5659",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "127824+zoosky@users.noreply.github.com",
            "name": "Zoo Sky",
            "username": "zoosky"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "6bf8761f90854123705e030349bff617315839dd",
          "message": "chore: adopt noyalib 0.0.64 (#210)\n\nnoyalib 0.0.64 is a performance release. A plain scalar made only of\nprintable ASCII passes an eight-bytes-at-a-time screen and skips the\ntwo printable checks behind it: the raw C0/DEL scan and the\nC1/U+FFFE/U+FFFF/BOM scan that 0.0.62 added. Those bytes pass both\nchecks anyway, so nothing yqr reads, writes, or refuses changes, and\nevery test passes unchanged. The eval and corpus benchmarks are faster\nor unchanged against main, with no regressions.\n\nThe lockfile changes only noyalib, and its checksum matches the\nupstream v0.0.64 release. The engine index at the end of the noyalib\nnotes in Cargo.toml now lists the bugs and specs from 0.0.57 to 0.0.63.\n\nSupersedes #206.",
          "timestamp": "2026-11-25T23:50:24+01:00",
          "tree_id": "c5572f8ca90df78d78ba4b7bbe6b8580784d1c72",
          "url": "https://github.com/zoosky/yqr/commit/6bf8761f90854123705e030349bff617315839dd"
        },
        "date": 1795647137598,
        "tool": "cargo",
        "benches": [
          {
            "name": "parse/nested_path",
            "value": 378,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "eval_str/field_access",
            "value": 3751,
            "range": "± 8",
            "unit": "ns/iter"
          },
          {
            "name": "eval_str/iterate_100",
            "value": 197631,
            "range": "± 778",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "127824+zoosky@users.noreply.github.com",
            "name": "Zoo Sky",
            "username": "zoosky"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "26bde17257286e6b5a6c359c51a9c024b9788c30",
          "message": "chore: release v0.14.2 (#211)\n\nMove to noyalib 0.0.64, a performance release. A plain scalar made only\nof printable ASCII skips the two printable checks behind a word-at-a-time\nscreen, so parsing does less work. What yqr reads, writes, and refuses\nis unchanged, and so are the filter language, the CLI, and the library\nAPI. The lockfile changes only noyalib and yqr's own version.",
          "timestamp": "2026-11-25T23:55:38+01:00",
          "tree_id": "8e1b496dc87fafc2828603feaced8127ecf5dbca",
          "url": "https://github.com/zoosky/yqr/commit/26bde17257286e6b5a6c359c51a9c024b9788c30"
        },
        "date": 1795647438433,
        "tool": "cargo",
        "benches": [
          {
            "name": "parse/nested_path",
            "value": 555,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "eval_str/field_access",
            "value": 6128,
            "range": "± 84",
            "unit": "ns/iter"
          },
          {
            "name": "eval_str/iterate_100",
            "value": 296210,
            "range": "± 7113",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "127824+zoosky@users.noreply.github.com",
            "name": "Zoo Sky",
            "username": "zoosky"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "e137f856443b3b1cfce4fd5e1fe64487425abb33",
          "message": "chore: adopt clap 4.6.10 (#212)\n\nclap moves from 4.6.8 to 4.6.10. The published clap_builder (4.6.7 to\n4.6.10) changes how the parser finds argument overrides, refactors the\nsubcommand lookup by argument, and drops an unreachable! after the help\nsubcommand. yqr declares no overrides and turns the help subcommand off,\nso the CLI parses and prints as before: 13 invocations are identical on\na 4.6.8 control build. clap_derive 4.6.9 only quiets an unused_result\nlint in generated code.\n\nThe lockfile changes only clap, clap_builder, and clap_derive, with the\nsame checksums as #205.\n\nSupersedes #205.",
          "timestamp": "2026-11-26T00:27:49+01:00",
          "tree_id": "55a580e1ed87f87cbbaa67df1fbfe6a0fa9b6bac",
          "url": "https://github.com/zoosky/yqr/commit/e137f856443b3b1cfce4fd5e1fe64487425abb33"
        },
        "date": 1795649374716,
        "tool": "cargo",
        "benches": [
          {
            "name": "parse/nested_path",
            "value": 590,
            "range": "± 18",
            "unit": "ns/iter"
          },
          {
            "name": "eval_str/field_access",
            "value": 6229,
            "range": "± 27",
            "unit": "ns/iter"
          },
          {
            "name": "eval_str/iterate_100",
            "value": 291609,
            "range": "± 34659",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "127824+zoosky@users.noreply.github.com",
            "name": "Zoo Sky",
            "username": "zoosky"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "7f17ba7448bb2938efb3290492b1d63ef5f749e2",
          "message": "feat: adopt jsonschema 0.63 (f053) (#213)\n\nvalidate --schema moves from jsonschema 0.61.2 to 0.63.1. Measured\nagainst a 0.61.2 control build:\n\n- In a pattern with a backreference, a lookbehind, or a negative\n  lookahead, \\w, \\d, \\s and . now follow ECMA 262. The verdicts move\n  both ways. ^(\\w)\\1$ now rejects \"éé\", so a document that passed can\n  exit 1. ^(\\W)\\1$ now accepts it, and a patternProperties key pattern\n  matches fewer keys, so the value under a non-ASCII key goes unchecked.\n- A named backreference compiles instead of making the schema a Y202.\n- A $ref to the bundled 2019-09, Draft 7, 6, or 4 meta-schema resolves\n  under its own $id without a fetch. Everything else is still a Y202.\n- The empty-enum, minContains, and maxContains messages are reworded.\n  The order of violations on one node, and their count for a\n  self-referencing schema, can change.\n\nFive unit tests pin the verdict changes, each failing on 0.61.2. The\nvalidate guide says which meta-schemas are built in. b041 and b042 are\nfiled for two message problems that predate the bump.\n\nSupersedes #207.",
          "timestamp": "2026-11-26T00:43:59+01:00",
          "tree_id": "5007769312a8890a2215b9f819fe90c78875f7d6",
          "url": "https://github.com/zoosky/yqr/commit/7f17ba7448bb2938efb3290492b1d63ef5f749e2"
        },
        "date": 1795650347524,
        "tool": "cargo",
        "benches": [
          {
            "name": "parse/nested_path",
            "value": 392,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "eval_str/field_access",
            "value": 3752,
            "range": "± 13",
            "unit": "ns/iter"
          },
          {
            "name": "eval_str/iterate_100",
            "value": 196835,
            "range": "± 735",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "127824+zoosky@users.noreply.github.com",
            "name": "Zoo Sky",
            "username": "zoosky"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "9ab40b2c1fdb41e8cf6f5dc213d7444a9ed18726",
          "message": "chore: release v0.15.0 (#214)\n\nA schema-validation release, and a minor because it changes verdicts:\nwith jsonschema 0.63.1, validate --schema follows ECMA 262 in a pattern\nwith a backreference, a lookbehind, or a negative lookahead. A document\nthat validated on 0.14.2 can now fail, and one that failed can now pass.\nclap moves to 4.6.10 with no change to the CLI. The filter language and\nthe library API are unchanged.",
          "timestamp": "2026-11-26T00:48:35+01:00",
          "tree_id": "e105883f5db61ff0ef022b0a787ec7f4c7410b89",
          "url": "https://github.com/zoosky/yqr/commit/9ab40b2c1fdb41e8cf6f5dc213d7444a9ed18726"
        },
        "date": 1795650612681,
        "tool": "cargo",
        "benches": [
          {
            "name": "parse/nested_path",
            "value": 575,
            "range": "± 18",
            "unit": "ns/iter"
          },
          {
            "name": "eval_str/field_access",
            "value": 6340,
            "range": "± 44",
            "unit": "ns/iter"
          },
          {
            "name": "eval_str/iterate_100",
            "value": 292645,
            "range": "± 1305",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "127824+zoosky@users.noreply.github.com",
            "name": "Zoo Sky",
            "username": "zoosky"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "eee69a84e0c561c4b82cabeaff9e38b7fd8e1d9f",
          "message": "fix(b042): word a refused schema reference in yqr's terms (#216)\n\n* fix(b042): word a refused schema reference in yqr's terms\n\nA schema reference the validator would have to retrieve now gives \"schema refers to '<uri>', which yqr never fetches; references resolve only within the schema file and to the built-in meta-schemas\" instead of jsonschema's advice to enable resolve-http or resolve-file. Every other compile error keeps its text; the code, help line and exit code are unchanged.\n\n* fix(b042): name a relative $dynamicRef as written\n\nA relative $dynamicRef arrives resolved against the validator's default base, json-schema:///, which the schema never contains. Strip it, and extend the unit test to a URN, a nested $ref and two $dynamicRefs. Records the review's skipped nits in the b042 spec.",
          "timestamp": "2026-11-26T20:19:04+01:00",
          "tree_id": "635ffc3d8e44017bb6e7a7931668612f0c74efaa",
          "url": "https://github.com/zoosky/yqr/commit/eee69a84e0c561c4b82cabeaff9e38b7fd8e1d9f"
        },
        "date": 1795720832358,
        "tool": "cargo",
        "benches": [
          {
            "name": "parse/nested_path",
            "value": 479,
            "range": "± 8",
            "unit": "ns/iter"
          },
          {
            "name": "eval_str/field_access",
            "value": 4742,
            "range": "± 40",
            "unit": "ns/iter"
          },
          {
            "name": "eval_str/iterate_100",
            "value": 226862,
            "range": "± 4503",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "ba2cbf24a3dcf429043029f84c3da6a9879e2eda",
          "message": "chore(deps): update rust crate jsonschema to v0.63.2 (#217)",
          "timestamp": "2026-11-26T20:19:45+01:00",
          "tree_id": "302abbea58bd38a8b2d575b8f1be4f9026d0a454",
          "url": "https://github.com/zoosky/yqr/commit/ba2cbf24a3dcf429043029f84c3da6a9879e2eda"
        },
        "date": 1795720899035,
        "tool": "cargo",
        "benches": [
          {
            "name": "parse/nested_path",
            "value": 573,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "eval_str/field_access",
            "value": 6209,
            "range": "± 62",
            "unit": "ns/iter"
          },
          {
            "name": "eval_str/iterate_100",
            "value": 295317,
            "range": "± 2806",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "127824+zoosky@users.noreply.github.com",
            "name": "Zoo Sky",
            "username": "zoosky"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "fd7eccca98f755de95a3ee9d9ccf21ce3d6dbf87",
          "message": "fix(b041): require jsonschema 0.63.2 and pin every unexpected key (#218)\n\njsonschema 0.63.2 carries the upstream fix (#2047) for #2046: alone,\n`additionalProperties: false` now reports one violation naming every\nunexpected key, as it does beside `properties`, instead of a false-schema\nerror for the first key's value. Renovate already moved Cargo.lock to\n0.63.2; Cargo.toml now requires it, so a fresh resolve cannot pick 0.63.1.\n\n`lone_additional_properties_false_names_every_key` pins the lone and the\n`properties: {}` forms to the same message and fails on 0.63.1. The b041\nspec records the control/candidate measurement: every verdict, exit code\nand position is unchanged, and only the lone form's message moves.",
          "timestamp": "2026-11-26T21:23:56+01:00",
          "tree_id": "b2443f4f03a34d797483a0de19296c3ed6312ab5",
          "url": "https://github.com/zoosky/yqr/commit/fd7eccca98f755de95a3ee9d9ccf21ce3d6dbf87"
        },
        "date": 1795724716519,
        "tool": "cargo",
        "benches": [
          {
            "name": "parse/nested_path",
            "value": 328,
            "range": "± 12",
            "unit": "ns/iter"
          },
          {
            "name": "eval_str/field_access",
            "value": 3636,
            "range": "± 101",
            "unit": "ns/iter"
          },
          {
            "name": "eval_str/iterate_100",
            "value": 196680,
            "range": "± 6131",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "127824+zoosky@users.noreply.github.com",
            "name": "Zoo Sky",
            "username": "zoosky"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "daaa424b14a3e8a485b04dc4e2fdcc10a8e4994d",
          "message": "chore: release v0.15.1 (#219)\n\n* chore: release v0.15.1\n\n* docs(changelog): add the v0.15.1 lead paragraph",
          "timestamp": "2026-11-26T21:36:06+01:00",
          "tree_id": "8e44c76335579dd649095252f7ac284419f0727a",
          "url": "https://github.com/zoosky/yqr/commit/daaa424b14a3e8a485b04dc4e2fdcc10a8e4994d"
        },
        "date": 1795725465546,
        "tool": "cargo",
        "benches": [
          {
            "name": "parse/nested_path",
            "value": 571,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "eval_str/field_access",
            "value": 6081,
            "range": "± 100",
            "unit": "ns/iter"
          },
          {
            "name": "eval_str/iterate_100",
            "value": 291718,
            "range": "± 2803",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "127824+zoosky@users.noreply.github.com",
            "name": "Zoo Sky",
            "username": "zoosky"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "dbd7fa75e74a6726df1898fdf60c61a4dfb71b56",
          "message": "fix(package): keep the testbed and renovate.json out of the crate (#220)\n\n`exclude` is a denylist, and `testbed/` (yqr-m007) landed after the\npackage-contents gate was written, so every release from 0.8.0 through\n0.15.1 carried its 14 files, about 63 KB. `renovate.json` rode along too.\nBoth join `exclude` and the gate's pattern; the package goes from 69 files\nto 54. m004 section 6.2 records it.",
          "timestamp": "2026-11-26T21:42:36+01:00",
          "tree_id": "584cc089af1480c4dc6afbd5691bbd0301d0b9f4",
          "url": "https://github.com/zoosky/yqr/commit/dbd7fa75e74a6726df1898fdf60c61a4dfb71b56"
        },
        "date": 1795725855520,
        "tool": "cargo",
        "benches": [
          {
            "name": "parse/nested_path",
            "value": 573,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "eval_str/field_access",
            "value": 6198,
            "range": "± 71",
            "unit": "ns/iter"
          },
          {
            "name": "eval_str/iterate_100",
            "value": 296194,
            "range": "± 1789",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "52fb4124f597bd73adf134e8052a80a7a81af8b6",
          "message": "fix(deps): update rust crate noyalib to 0.0.65 (#225)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-12-14T16:32:57+01:00",
          "tree_id": "e16ceb6fdd9a17b6b5fce72119075b67426541d6",
          "url": "https://github.com/zoosky/yqr/commit/52fb4124f597bd73adf134e8052a80a7a81af8b6"
        },
        "date": 1797262491474,
        "tool": "cargo",
        "benches": [
          {
            "name": "parse/nested_path",
            "value": 464,
            "range": "± 9",
            "unit": "ns/iter"
          },
          {
            "name": "eval_str/field_access",
            "value": 4577,
            "range": "± 109",
            "unit": "ns/iter"
          },
          {
            "name": "eval_str/iterate_100",
            "value": 220247,
            "range": "± 2526",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "127824+zoosky@users.noreply.github.com",
            "name": "Zoo Sky",
            "username": "zoosky"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "b58e87efd6e5608d7974139b1db11352aa2c8b06",
          "message": "fix(deps): leave the serde_json advisories and yanked crates for 0.15.2 (#228)\n\nThe lockfile moves serde_json from 1.0.154, which has RUSTSEC-2026-0649,\nRUSTSEC-2026-0650 and RUSTSEC-2026-0659, to 1.0.157. It also leaves the\nyanked serde, serde_core and serde_derive 1.0.229 and pin-project-lite\n0.2.17. The schema feature requires serde_json 1.0.157, so a dependent\ncannot resolve an older one.\n\nThe changelog gets the [Unreleased] entries of 0.15.2: noyalib 0.0.65\npoints the error of a raw control character at the character.",
          "timestamp": "2026-12-14T16:39:52+01:00",
          "tree_id": "a8d317b149a3fca413a1d194ab4cf337ccefdb46",
          "url": "https://github.com/zoosky/yqr/commit/b58e87efd6e5608d7974139b1db11352aa2c8b06"
        },
        "date": 1797262912650,
        "tool": "cargo",
        "benches": [
          {
            "name": "parse/nested_path",
            "value": 593,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "eval_str/field_access",
            "value": 6000,
            "range": "± 38",
            "unit": "ns/iter"
          },
          {
            "name": "eval_str/iterate_100",
            "value": 288335,
            "range": "± 4586",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "127824+zoosky@users.noreply.github.com",
            "name": "Zoo Sky",
            "username": "zoosky"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "3b898ae4347db1fcd9d0650d8840d525433f54ee",
          "message": "chore: release v0.15.2 (#229)",
          "timestamp": "2026-12-14T16:44:36+01:00",
          "tree_id": "95dce78474c86c9c3f47e1ef3de9df0399d9d5b5",
          "url": "https://github.com/zoosky/yqr/commit/3b898ae4347db1fcd9d0650d8840d525433f54ee"
        },
        "date": 1797263178910,
        "tool": "cargo",
        "benches": [
          {
            "name": "parse/nested_path",
            "value": 580,
            "range": "± 20",
            "unit": "ns/iter"
          },
          {
            "name": "eval_str/field_access",
            "value": 6188,
            "range": "± 218",
            "unit": "ns/iter"
          },
          {
            "name": "eval_str/iterate_100",
            "value": 291617,
            "range": "± 7089",
            "unit": "ns/iter"
          }
        ]
      }
    ]
  }
}