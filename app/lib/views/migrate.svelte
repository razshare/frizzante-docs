<script lang="ts">
    import frizzanteGenerateMigrationPng from "$lib/assets/frizzante-generate-migration.png"
    import Code from "$lib/components/code.svelte"
    import FileTree from "$lib/components/file_tree.svelte"
    import Footer from "$lib/components/footer.svelte"
    import Image from "$lib/components/image.svelte"
    import InlineCode from "$lib/components/inline_code.svelte"
    import Note from "$lib/components/note.svelte"
    import Page from "$lib/components/page.svelte"
    import RightSidebar from "$lib/components/right_sidebar.svelte"
    import Tip from "$lib/components/tip.svelte"
    import Title from "$lib/components/title.svelte"
    import { base } from "$lib/scripts/strings/base"
    let { prefix } = $props()
</script>

<Page title="Migrate" {prefix}>
    <Title text="Migrate" />
    <span>
        Frizzante comes with a default sqlite database setup which you can initialize and migrate through Go and Sql
        code.
    </span>
    <br />
    <br />
    <Title text="Create Migration Files" />
    <span>Migration files usually live under</span>
    <InlineCode source="migrate/migrations" />
    <span>.</span>
    <FileTree>
        {#snippet children({ Directory, File })}
            <Directory name="migrate" expanded>
                <Directory name="migrations" expanded>
                    <File name="2025_01_01T09_16_00+02_00.sql" />
                    <File name="2026_07_17T09_54_35+02_00.sql" />
                </Directory>
            </Directory>
        {/snippet}
    </FileTree>
    <br />
    <span>You can either create these files manually, or use</span>
    <InlineCode source="frizzante generate/migration" />
    <span>which will create a migration file using the local date, time and timezone.</span>
    <br />
    <br />
    <Image src={frizzanteGenerateMigrationPng} />
    <br />
    <br />
    <span>Each migration file has a</span>
    <InlineCode source="-- migrate: up" />
    <span>and a</span>
    <InlineCode source="-- migrate: down" />
    <span>sections, which are executed respectively when a migration runs forwards and backwards.</span>
    <br />
    <Code
        lang="sql"
        source={`
            -- migration: down
            drop table if exists sessions;
            drop table if exists todos;

            -- migration: up
            create table if not exists sessions(
            id varchar(36) primary key,
            created_at datetime not null,
            updated_at datetime not null,
            roles varchar(256) not null default 'user',
            user_id varchar(256) not null default 'guest',
            error text not null default ''
            );
            create table if not exists todos(
                id varchar(36) primary key,
                session_id varchar(36) not null,
                description varchar(256) not null default '',
                checked int not null default 0,
                foreign key (session_id) references sessions(id)
            );
        `}
    />
    <Note>The order in which these sections are defined is irrelevant.</Note>
    <br />
    <Title text="Create Migrate Program" />

    <span>You can automate initialization and migration of your database by defining a</span>
    <InlineCode source="./migrate" />
    <span>program at the root of your project.</span>

    <Tip>
        <span>The following migrate program comes with the base starter template.</span>
        <br />
        <br />
        <span
            >This implementation manages and tracks migrations within the database itself, however it is intended for
            you to modify it according to your needs and/or preferences.</span
        >
    </Tip>

    <FileTree>
        {#snippet children({ Directory, File })}
            <Directory name="migrate" expanded>
                <Directory name="migrations" expanded>
                    <File name="2025_01_01T09_16_00+02_00.sql" />
                    <File name="2026_07_17T09_54_35+02_00.sql" />
                </Directory>
                <File name="main.go" />
            </Directory>
        {/snippet}
    </FileTree>
    <Code
        lang="go"
        source={`
            package main

            import (
                "context"
                "database/sql"
                "embed"
                "flag"
                "fmt"
                "log"

                "main/lib/databases"
                "main/lib/databases/sqlite"
                "main/lib/schema"
            )

            //go:embed migrations
            var efs embed.FS
            var direction = databases.MigrationDirectionUp

            func main() {
                flag.Parse()
                args := flag.Args()
                list := len(args) > 0 && args[0] == "list"
                down := len(args) > 0 && args[0] == "down"
                if down {
                    direction = databases.MigrationDirectionDown
                    fmt.Println("migrating down")
                } else {
                    fmt.Println("migrating up")
                }
                // no need to close database connection,
                // this program runs once and dies immediately
                var err error
                var database *sql.DB
                if database, err = sqlite.Connect(); err != nil {
                    log.Fatal(err)
                }
                queries := schema.New(database)
                switch true {
                case list:
                    if err = databases.ListMigrations(databases.ListMigrationsOptions{
                        Efs:       efs,
                        Direction: direction,
                        Exists: func(version string) (exists bool, err error) {
                            var migration []schema.Migration
                            if migration, err = queries.FindMigration(context.Background(), version); err != nil {
                                return false, err
                            }
                            exists = len(migration) > 0
                            return
                        },
                    }); err != nil {
                        log.Fatal(err)
                    }
                default:
                    var counter int
                    if err = databases.Migrate(databases.MigrateOptions{
                        Efs:          efs,
                        Database:     database,
                        Direction:    direction,
                        FirstVersion: "2026_07_13T09_19_15+02_00.sql",
                        Stop: func(_ string) bool {
                            counter++
                            if direction == databases.MigrationDirectionDown {
                                return counter > 1
                            }
                            return false
                        },
                        Add: func(version string) (err error) {
                            err = queries.AddMigration(context.Background(), version)
                            return
                        },
                        Remove: func(version string) (err error) {
                            err = queries.RemoveMigration(context.Background(), version)
                            return
                        },
                        Exists: func(version string) (exists bool, err error) {
                            var migration []schema.Migration
                            if migration, err = queries.FindMigration(context.Background(), version); err != nil {
                                return false, err
                            }
                            exists = len(migration) > 0
                            return
                        },
                    }); err != nil {
                        log.Fatal(err)
                    }
                }
            }
        `}
    />
    <Note>
        <span>Function</span>
        <InlineCode source="databases.Connect()" />
        <span>will initialize a</span>
        <InlineCode source="source.sqlite" />
        <span>database file if it doesn't already exist.</span>
        <br />
        <br />
        <span>
            Future database solutions will probably not have this feature, this is something that can generally be done
            only with sqlite.
        </span>
    </Note>
    <Note>
        <span>Note that this program embeds the migration files.</span>
    </Note>
    <span>This will run all migrations from the</span>
    <InlineCode source="first" />
    <span>one to the</span>
    <InlineCode source="last" />
    <span>one, skipping migrations that have already been executed.</span>
    <br />
    <br />
    <Title text="Execute Migrations" />
    <span>Run the program</span>
    <Code
        lang="sh"
        source={`
            frizzante migrate
            # or go run ./migrate
        `}
    />
    <span>this will migrate your database up.</span>
    <br />
    <br />
    <span>You can also migrate it down.</span>
    <Code
        lang="sh"
        source={`
            frizzante migrate down
            # or go run ./migrate down
        `}
    />
    <Note>
        <span>
            Since the migrate program from above embeds the migration files, it's a portable binary that can single
            handedly initialize and migrate your database.
        </span>
    </Note>
    {#snippet rightSidebar({ body })}
        <RightSidebar
            {body}
            items={[
                { shift: 0, text: "Migrate" },
                { shift: 0, text: "Create Migration Files" },
                { shift: 0, text: "Create Migrate Program" },
                { shift: 0, text: "Execute Migrations" },
            ]}
        />
    {/snippet}
    {#snippet footer()}
        <Footer
            previous={{ label: "Schema", href: base("/schema", { prefix }) }}
            next={{ label: "Build Checkpoints", href: base("/build_checkpoints", { prefix }) }}
        />
    {/snippet}
</Page>
