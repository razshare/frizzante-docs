<script lang="ts">
    import Code from "$lib/components/code.svelte"
    import FileTree from "$lib/components/file_tree.svelte"
    import Footer from "$lib/components/footer.svelte"
    import InlineCode from "$lib/components/inline_code.svelte"
    import Note from "$lib/components/note.svelte"
    import Page from "$lib/components/page.svelte"
    import RightSidebar from "$lib/components/right_sidebar.svelte"
    import Tip from "$lib/components/tip.svelte"
    import Title from "$lib/components/title.svelte"
    import { base } from "$lib/scripts/strings/base"
    import { href } from "$lib/scripts/web/href.svelte"
    import { mdiApplication, mdiCodeBraces, mdiFolder } from "@mdi/js"
    let { prefix } = $props()
</script>

<Page title="Cli" {prefix}>
    <Title text="Cli" />
    <span>The cli provides various commands to manage your project lifecycle, from creation to deployment.</span>
    <br />
    <br />
    <Title text="Create Project" />
    <Code
        lang="sh"
        source={`
            frizzante create my_project
            # or frizzante c my_project
        `}
    />
    <span>Creates a new project in a new directory using the given name.</span>
    <FileTree>
        {#snippet children({ Directory, File })}
            <Directory name="MyProject" icon={mdiFolder} expanded>
                <Directory name="app" icon={mdiFolder} expanded>
                    <File name="index.html" icon={mdiCodeBraces} />
                </Directory>
                <File name="main.go" icon={mdiCodeBraces} />
            </Directory>
        {/snippet}
    </FileTree>
    <br />
    <br />
    <Title text="Generate" />
    <Code
        lang="sh"
        source={`
            frizzante generate/*
        `}
    />
    <span>This command generates code and/or resources.</span>
    <Note>
        <span>Many of frizzante’s functionalities come as code and resource generations, not as packages.</span>
    </Note>
    <ul>
        <li>
            <InlineCode source="frizzante generate/migration" />
            <span>generates a new database migration</span>
        </li>
        <li>
            <InlineCode source="frizzante generate/types" />
            <span>generates server types (TypeScript)</span>
        </li>
        <li>
            <InlineCode source="frizzante generate/schema" />
            <span>generates database schema (Go)</span>
        </li>
        <li>
            <InlineCode source="frizzante generate/snapshot" />
            <span>generates snapshot</span>
        </li>
        <li>
            <InlineCode source="frizzante generate/web/makefile" />
            <span>generates web makefile</span>
        </li>
        <li>
            <InlineCode source="frizzante generate/term/makefile" />
            <span>generates term makefile</span>
        </li>
        <li>
            <InlineCode source="frizzante generate/config/air" />
            <span>generates air configuration file</span>
        </li>
        <li>
            <InlineCode source="frizzante generate/binary/air" />
            <span>generates air binary</span>
        </li>
        <li>
            <InlineCode source="frizzante generate/binary/sqlc" />
            <span>generates sqlc binary</span>
        </li>
        <li>
            <InlineCode source="frizzante generate/binary/bun" />
            <span>generates bun binary</span>
        </li>
        <li>
            <InlineCode source="frizzante generate/package/go/web" />
            <span>generates go web package</span>
        </li>
        <li>
            <InlineCode source="frizzante generate/package/app/web" />
            <span>generates app web package</span>
        </li>
        <li>
            <InlineCode source="frizzante generate/package/term" />
            <span>generates term package</span>
        </li>
        <li>
            <InlineCode source="frizzante generate/package/databases" />
            <span>generates databases package</span>
        </li>
        <li>
            <InlineCode source="frizzante generate/package/files" />
            <span>generates files package</span>
        </li>
        <li>
            <InlineCode source="frizzante generate/package/embeds" />
            <span>generates embeds package</span>
        </li>
        <li>
            <InlineCode source="frizzante generate/package/icons" />
            <span>generates icons package</span>
        </li>
        <li>
            <InlineCode source="frizzante generate/package/csr" />
            <span>generates csr package</span>
        </li>
        <li>
            <InlineCode source="frizzante generate/package/ssr" />
            <span>generates ssr package</span>
        </li>
        <li>
            <InlineCode source="frizzante generate/zepto.css" />
            <span>generates zepto.css</span>
        </li>
        <li>
            <InlineCode source="frizzante generate/app" />
            <span>generates app directory</span>
        </li>
    </ul>
    <br />
    <br />
    <Title text="Configure" />
    <Code lang="sh" source="frizzante configure" />
    <span>Runs</span>
    <ol>
        <li><InlineCode source="frizzante generate/binary/air" /></li>
        <li><InlineCode source="frizzante generate/binary/bun" /></li>
        <li><InlineCode source="frizzante install" /></li>
        <li><InlineCode source="frizzante package" /></li>
        <li><InlineCode source="frizzante migrate" /></li>
    </ol>
    <span>
        This will generate Air and Bun binaries in <InlineCode source={".gen/{air,bun}"} />.
    </span>
    <FileTree>
        {#snippet children({ Directory, File })}
            <Directory name=".gen" icon={mdiFolder} expanded>
                <Directory name="air" icon={mdiFolder} expanded>
                    <File name="air" icon={mdiCodeBraces} />
                </Directory>
                <Directory name="bun" icon={mdiFolder} expanded>
                    <File name="bun" icon={mdiCodeBraces} />
                </Directory>
            </Directory>
        {/snippet}
    </FileTree>
    <br />
    <br />
    <Title text="Install" />
    <Code
        lang="sh"
        source={`
            frizzante install
            # or frizzante i
        `}
    />
    <span>
        Installs Go and JavaScript packages from <InlineCode source="go.mod" /> and
        <InlineCode source="app/package.json" />.
    </span>
    <FileTree>
        {#snippet children({ Directory, File })}
            <Directory name="app" expanded>
                <File name="package.json" icon={mdiCodeBraces} />
            </Directory>
            <File name="go.mod" />
        {/snippet}
    </FileTree>
    <Note>
        <span>
            JavaScript packages are installed using <InlineCode source=".gen/bun/bun" /> by default. You can point to a custom
            Bun binary of your choice by setting <InlineCode source="-bun" />.
        </span>

        <span>
            For example, the following will install JavaScript packages using a
            <InlineCode source="~/.bun/bun binary" />
        </span>
        <Code lang="sh" source="frizzante -bun=~/.bun/bun install" />
        <span>Alternatively you can also use a global binary.</span>
        <Code lang="sh" source="frizzante -bun=bun install" />
        <span>This will force the cli to use the binary present in your path.</span>
    </Note>
    <br />
    <br />
    <Title text="Update" />
    <Code
        lang="sh"
        source={`
            frizzante update
            # or frizzante u
        `}
    />
    <span>
        Updates Go and JavaScript packages from <InlineCode source="go.mod" /> and
        <InlineCode source="app/package.json" />.
    </span>
    <FileTree>
        {#snippet children({ Directory, File })}
            <File name="go.mod" />
            <Directory name="app" expanded>
                <File name="package.json" icon={mdiCodeBraces} />
            </Directory>
        {/snippet}
    </FileTree>
    <Note>
        <span>
            JavaScript packages are updated using <InlineCode source=".gen/bun/bun" /> by default. You can point to a custom
            Bun binary of your choice by setting <InlineCode source="-bun" />
        </span>
        <span>
            For example, the following will update JavaScript packages using a
            <InlineCode source="~/.bun/bun binary" />
        </span>
        <Code lang="sh" source="frizzante -bun=~/.bun/bun update" />
        <span>Alternatively you can also use a global binary.</span>
        <Code lang="sh" source="frizzante -bun=bun update" />
        <span>This will force the cli to use the binary present in your path.</span>
    </Note>
    <br />
    <br />
    <Title text="Package" />
    <Code
        lang="sh"
        source={`
            frizzante package
            # or frizzante p
        `}
    />
    <span>
        Runs
        <InlineCode source="vite build" />
        and
        <InlineCode source="vite build -ssr" />
        in order to package the the
        <InlineCode source="app" />
        directory into
        <InlineCode source="app/dist" />.
    </span>
    <FileTree>
        {#snippet children({ Directory, File })}
            <Directory name="app" expanded>
                <Directory name="dist" expanded>
                    <Directory name="client" expanded>
                        <Directory name="assets" expanded>
                            <File name={"index-{hash}.css"} icon={mdiCodeBraces} />
                            <File name={"index-{hash}.js"} icon={mdiCodeBraces} />
                        </Directory>
                        <File name="index.html" icon={mdiCodeBraces} />
                    </Directory>
                    <File name="app.server.js" icon={mdiCodeBraces} />
                </Directory>
            </Directory>
        {/snippet}
    </FileTree>
    <span>
        The output contains a <InlineCode source="client" /> directory which can be simply served as is to the client and
        a <InlineCode source="app.server.js" />
        file that can be executed on the server in order to render the contents of the application in advanced.
    </span>
    <Note>
        <span>
            Your app directory is packaged using <InlineCode source=".gen/bun/bun" /> by default. You can point to a custom
            Bun binary of your choice by setting <InlineCode source="-bun" />.
        </span>
        <br />
        <br />
        <span>
            For example, the following will package your app using a <InlineCode source="~/.bun/bun binary" />
        </span>
        <Code lang="sh" source="frizzante -bun=~/.bun/bun package" />
        <span>Alternatively you can also use a global binary.</span>
        <Code lang="sh" source="frizzante -bun=bun package" />
        <span>This will force the cli to use the binary present in your path.</span>
    </Note>
    <br />
    <br />
    <Title text="Dev" />
    <Code
        lang="sh"
        source={`
            frizzante dev
            # or frizzante d
        `}
    />
    <span>
        Runs <a target="_blank" href="https://github.com/air-verse/air">Air</a> and
        <InlineCode source="frizzante package-watch" /> in parallel.
    </span>
    <Note>
        <span>
            The cli uses <InlineCode source=".gen/air/air" /> by default. You can point to a custom Air binary of your choice
            by setting <InlineCode source="-air" />.
        </span>
        <br />
        <br />
        <span>For example, the following will run air using a <InlineCode source="~/.air/air" /> binary.</span>
        <Code lang="sh" source="frizzante -air=~/.air/air dev" />
        <span>You can also use a global binary.</span>
        <Code lang="sh" source="frizzante -air=air dev" />
        <span>Or even use custom paths for both Air and Bun.</span>
        <Code lang="sh" source="frizzante -air=air -bun=bun dev" />
    </Note>
    <br />
    <br />
    <Title text="Migrate" />
    <Code lang="sh" source="frizzante migrate" />
    <span>Runs the</span>
    <InlineCode source="./migrate" />
    <span>program.</span>
    <Note>
        <span>Fore more details on migrations see the <a {...href("/migrate")}>migrate</a> guide.</span>
    </Note>
    <br />
    <br />
    <Title text="Build" />
    <Code
        lang="sh"
        source={`
            frizzante build
            # or frizzante b
        `}
    />
    <span>
        Runs <InlineCode source="frizzante package" /> and then builds the <InlineCode source="./migrate" /> program and the
        main Go program in
        <InlineCode source=".gen/bin/migrate" /> and
        <InlineCode source=".gen/bin/start" />.
    </span>
    <FileTree>
        {#snippet children({ Directory, File })}
            <Directory name=".gen" expanded>
                <Directory name="bin" expanded>
                    <File name="migrate" icon={mdiApplication} />
                    <File name="start" icon={mdiApplication} />
                </Directory>
            </Directory>
        {/snippet}
    </FileTree>
    <Note>
        <span>You can specify the output directory of the build process with <InlineCode source="-output" /></span>
    </Note>
    <Tip>
        <span>You can pass</span>
        <InlineCode source="no-package" />
        <span>as an argument in order to omit packaging the frontend bundles.</span>
        <br />
        <br />
        <span>This is useful when you want to build your native binary for multiple platforms at once, for example</span
        >
        <Code
            lang="sh"
            source={`
            #!/usr/bin/env bash
            frizzante package
            GOOS=windows GOARCH=amd64 frizzante build -output=".gen/bin/windows-amd64" no-package &\\
            GOOS=linux GOARCH=amd64 frizzante build -output=".gen/bin/linux-amd64" no-package &\\
            GOOS=linux GOARCH=arm64 frizzante build -output=".gen/bin/linux-arm64" no-package &\\
            GOOS=darwin GOARCH=amd64 frizzante build -output=".gen/bin/darwin-amd64" no-package &\\
            GOOS=darwin GOARCH=arm64 frizzante build -output=".gen/bin/darwin-arm64" no-package &\\
            wait
        `}
        />
        <span>
            This script will build your web bundles once and then build the native binary for each platform in parallel.
        </span>
    </Tip>
    <br />
    <br />
    <Title text="Check" />
    <Code lang="sh" source="frizzante check" />
    <span>
        Runs <InlineCode source="eslint" /> and <InlineCode source="svelte-check" /> in your
        <InlineCode source="app" /> directory in order to detect code syntax and style errors.
    </span>
    <Note>
        <span>
            Checks are run using <InlineCode source=".gen/bun/bun" /> by default. You can point to a custom Bun binary of
            your choice by setting <InlineCode source="-bun" />.
        </span>
        <span>
            For example, the following will check your app using a
            <InlineCode source="~/.bun/bun" /> binary.
        </span>
        <Code lang="sh" source="frizzante -bun=~/.bun/bun check" />
        <span>Alternatively you can also use a global binary.</span>
        <Code lang="sh" source="frizzante -bun=bun check" />
        <span>This will force the cli to use the binary present in your path.</span>
    </Note>
    <br />
    <br />
    <Title text="Format" />
    <Code
        lang="sh"
        source={`
            frizzante format
            # or frizzante f
        `}
    />
    <span>
        This will run <InlineCode source="go fmt ./..." /> and <InlineCode source="prettier -write ." />
        in your <InlineCode source="app" /> directory.
    </span>
    <Note>
        <span>
            Prettier is run using <InlineCode source=".gen/bun/bun" /> by default. You can point to a custom Bun binary of
            your choice by setting <InlineCode source="-bun" />.
        </span>
        <span>
            For example, the following will format your app using a <InlineCode source="~/.bun/bun" /> binary.
        </span>
        <Code lang="sh" source="frizzante -bun=~/.bun/bun format" />
        <span>Alternatively you can also use a global binary.</span>
        <Code lang="sh" source="frizzante -bun=bun format" />
        <span>This will force the cli to use the binary present in your path.</span>
    </Note>
    <br />
    <br />
    <Title text="Clean" />
    <Code lang="sh" source="frizzante clean" />
    <span>
        Removes
        <InlineCode source=".gen" />,
        <InlineCode source="app/dist" />,
        <InlineCode source="app/.vite" />,
        <InlineCode source="app/node_modules" />,
        <InlineCode source="cover.html" />,
        <InlineCode source="cover.out" />
    </span>
    <br />
    <br />
    <Title text="Reset" />
    <Code lang="sh" source="frizzante reset" />
    <span>Deletes frizzante’s global cache.</span>
    <Note>
        <span>The global cache is located at <InlineCode source="~/.frizzante" /> by default.</span>
        <Tip>
            <span>
                You can configure this location by setting <InlineCode source="FRIZZANTE_HOME" />
                to whatever path you want in your environment variables.
            </span>
        </Tip>
    </Note>
    <br />
    <br />
    <Title text="Version" />
    <Code
        lang="sh"
        source={`
            frizzante version
            # or frizzante v
        `}
    />
    <span>Displays the version of the binary.</span>
    {#snippet rightSidebar({ body })}
        <RightSidebar
            {body}
            items={[
                { shift: 0, text: "Cli" },
                { shift: 0, text: "Create Project" },
                { shift: 0, text: "Generate" },
                { shift: 0, text: "Configure" },
                { shift: 0, text: "Install" },
                { shift: 0, text: "Update" },
                { shift: 0, text: "Package" },
                { shift: 0, text: "Package Watch" },
                { shift: 0, text: "Migrate" },
                { shift: 0, text: "Build" },
                { shift: 0, text: "Check" },
                { shift: 0, text: "Touch" },
                { shift: 0, text: "Clean" },
                { shift: 0, text: "Reset" },
                { shift: 0, text: "Strict" },
                { shift: 0, text: "Version" },
            ]}
        />
    {/snippet}
    {#snippet footer()}
        <Footer
            previous={{ label: "Web Standards", href: base("/web_standards", { prefix }) }}
            next={{ label: "Schema", href: base("/schema", { prefix }) }}
        />
    {/snippet}
</Page>
