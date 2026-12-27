<script lang="ts">
    import Code from "$lib/components/code.svelte"
    import FileTree from "$lib/components/file_tree.svelte"
    import Footer from "$lib/components/footer.svelte"
    import InlineCode from "$lib/components/inline_code.svelte"
    import KeyedSection from "$lib/components/keyed_section.svelte"
    import Note from "$lib/components/note.svelte"
    import Page from "$lib/components/page.svelte"
    import RightSidebar from "$lib/components/right_sidebar.svelte"
    import Title from "$lib/components/title.svelte"
    import { base } from "$lib/scripts/strings/base"
    import { mdiPackage } from "@mdi/js"
    let { prefix } = $props()
</script>

<Page title="Get Started" {prefix}>
    <Title text="Get Started" />
    <span>
        Frizzante is an opinionated web server framework written in
        <a href="https://go.dev/" target="_blank">Go</a>
        that uses <a href="https://svelte.dev/" target="_blank">Svelte</a> to render web pages.
    </span>
    <br />
    <br />
    <KeyedSection key="1" description="Install frizzante.">
        <Code lang="bash" source="go install github.com/razshare/frizzante/v2@latest" />
        <Note>
            <span>Remember to add Go binaries to your path.</span>
            <Code lang="bash" source={["export GOPATH=$HOME/go", "export PATH=$PATH:$GOPATH/bin"].join("\n")} />
        </Note>
    </KeyedSection>
    <KeyedSection key="2" description="Create project.">
        <Code lang="bash" source="frizzante create my_project" />
    </KeyedSection>
    <KeyedSection key="3" description="Configure project.">
        <Code lang="bash" source="frizzante configure" />
    </KeyedSection>
    <KeyedSection key="4" description="Migrate development.">
        <Code lang="bash" source="frizzante migrate" />
        <Note>
            <span>The starting template uses Sqlite3 as a database, which requires GCC to be installed on your machine.</span>
            <br/>
            <span>If you don't have it installed, get started <a target="_blank" href="https://www.msys2.org/">here</a>.</span>
        </Note>
    </KeyedSection>
    <KeyedSection key="5" description="Start development.">
        <Code lang="bash" source="frizzante dev" />
    </KeyedSection>
    <KeyedSection key="6" description="Build production.">
        <Code lang="bash" source="frizzante build" />
        <span>This will create two executables,</span>
        <InlineCode source=".gen/bin/migrate" />
        <span>and</span>
        <InlineCode source=".gen/bin/start" />
        <span>.</span>
        <br />
        <FileTree>
            {#snippet children({ Directory, File })}
                <Directory name=".gen" expanded>
                    <Directory name="bin" expanded>
                        <File name="migrate" icon={mdiPackage}></File>
                        <File name="start" icon={mdiPackage}></File>
                    </Directory>
                </Directory>
            {/snippet}
        </FileTree>
    </KeyedSection>
    <KeyedSection key="7" description="Migrate production.">
        <Code lang="bash" source=".gen/bin/migrate" />
    </KeyedSection>
    <KeyedSection key="8" description="Start application.">
        <Code lang="bash" source=".gen/bin/start" />
        <Note>
            <InlineCode source=".gen/bin/start" />
            <span>is a standalone binary, it contains all html, css and javascript bundles.</span>
        </Note>
    </KeyedSection>
    {#snippet rightSidebar({ body })}
        <RightSidebar
            {body}
            items={[
                { shift: 0, text: "Get Started" },
                { shift: 1, text: "Install frizzante" },
                { shift: 1, text: "Create project" },
                { shift: 1, text: "Configure project" },
                { shift: 1, text: "Migrate development" },
                { shift: 1, text: "Configure project" },
                { shift: 1, text: "Start development" },
                { shift: 1, text: "Build application" },
                { shift: 1, text: "Migrate production" },
                { shift: 1, text: "Start application" },
            ]}
        />
    {/snippet}
    {#snippet footer()}
        <Footer next={{ label: "Basics", href: base("/basics", { prefix }) }} />
    {/snippet}
</Page>
