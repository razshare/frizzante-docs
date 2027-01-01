package main

import (
	"embed"
	"errors"
	"log"
	"net/http"
	"os"

	"main/lib/svelte/ssr"
	"main/lib/web/routes"
	"main/lib/web/routes/statics"
	"main/lib/web/scopes"
	"main/lib/web/send"
	"main/lib/web/servers"
	"main/lib/web/views"
)

//go:generate frizzante clean
//go:generate frizzante configure
//go:embed app/dist
var efs embed.FS
var erl = log.New(os.Stderr, "[error]: ", log.Ldate|log.Ltime)
var inl = log.New(os.Stdout, "[info]: ", log.Ldate|log.Ltime)
var rr = ssr.New(ssr.Options{Efs: efs, ErrorLog: erl, InfoLog: inl, Limit: 1})
var shr = map[string]any{"prefix": os.Getenv("PREFIX")}
var its = []routes.Route{
	{Pattern: "GET /", Handler: func(_ scopes.Scope, r *http.Request, w http.ResponseWriter) {
		if x, err := send.RequestedFile(w, r, efs, "/"); err != nil || !x {
			send.View(w, r, rr, views.View{Name: "GetStarted", Props: shr})
		}
	}},
	{Pattern: "GET /get_started", Handler: func(_ scopes.Scope, r *http.Request, w http.ResponseWriter) {
		send.View(w, r, rr, views.View{Name: "GetStarted", Props: shr})
	}},
	{Pattern: "GET /basics", Handler: func(_ scopes.Scope, r *http.Request, w http.ResponseWriter) {
		send.View(w, r, rr, views.View{Name: "Basics", Props: shr})
	}},
	{Pattern: "GET /build_checkpoints", Handler: func(_ scopes.Scope, r *http.Request, w http.ResponseWriter) {
		send.View(w, r, rr, views.View{Name: "BuildCheckpoints", Props: shr})
	}},
	{Pattern: "GET /web_sockets", Handler: func(_ scopes.Scope, r *http.Request, w http.ResponseWriter) {
		send.View(w, r, rr, views.View{Name: "WebSockets", Props: shr})
	}},
	{Pattern: "GET /server_sent_events", Handler: func(_ scopes.Scope, r *http.Request, w http.ResponseWriter) {
		send.View(w, r, rr, views.View{Name: "ServerSentEvents", Props: shr})
	}},
	{Pattern: "GET /guards", Handler: func(_ scopes.Scope, r *http.Request, w http.ResponseWriter) {
		send.View(w, r, rr, views.View{Name: "Guards", Props: shr})
	}},
	{Pattern: "GET /views", Handler: func(_ scopes.Scope, r *http.Request, w http.ResponseWriter) {
		send.View(w, r, rr, views.View{Name: "Views", Props: shr})
	}},
	{Pattern: "GET /web_standards", Handler: func(_ scopes.Scope, r *http.Request, w http.ResponseWriter) {
		send.View(w, r, rr, views.View{Name: "WebStandards", Props: shr})
	}},
	{Pattern: "GET /type_definitions", Handler: func(_ scopes.Scope, r *http.Request, w http.ResponseWriter) {
		send.View(w, r, rr, views.View{Name: "TypeDefinitions", Props: shr})
	}},
	{Pattern: "GET /todos_example", Handler: func(_ scopes.Scope, r *http.Request, w http.ResponseWriter) {
		send.View(w, r, rr, views.View{Name: "TodosExample", Props: shr})
	}},
	{Pattern: "GET /cli", Handler: func(_ scopes.Scope, r *http.Request, w http.ResponseWriter) {
		send.View(w, r, rr, views.View{Name: "Cli", Props: shr})
	}},
	{Pattern: "GET /schema", Handler: func(_ scopes.Scope, r *http.Request, w http.ResponseWriter) {
		send.View(w, r, rr, views.View{Name: "Schema", Props: shr})
	}},
	{Pattern: "GET /migrate", Handler: func(_ scopes.Scope, r *http.Request, w http.ResponseWriter) {
		send.View(w, r, rr, views.View{Name: "Migrate", Props: shr})
	}},
	{Pattern: "GET /snapshots", Handler: func(_ scopes.Scope, r *http.Request, w http.ResponseWriter) {
		send.View(w, r, rr, views.View{Name: "Snapshots", Props: shr})
	}},
	{Pattern: "GET /docker", Handler: func(_ scopes.Scope, r *http.Request, w http.ResponseWriter) {
		send.View(w, r, rr, views.View{Name: "Docker", Props: shr})
	}},
	{Pattern: "GET /issues", Handler: func(_ scopes.Scope, r *http.Request, w http.ResponseWriter) {
		send.View(w, r, rr, views.View{Name: "Issues", Props: shr})
	}},
	{Pattern: "GET /contributing", Handler: func(_ scopes.Scope, r *http.Request, w http.ResponseWriter) {
		send.View(w, r, rr, views.View{Name: "Contributing", Props: shr})
	}},
	{Pattern: "GET /faq", Handler: func(_ scopes.Scope, r *http.Request, w http.ResponseWriter) {
		send.View(w, r, rr, views.View{Name: "Faq", Props: shr})
	}},
	{Pattern: "GET /full_screen_menu", Handler: func(_ scopes.Scope, r *http.Request, w http.ResponseWriter) {
		send.View(w, r, rr, views.View{Name: "FullScreenMenu", Props: shr})
	}},
}
var sre = servers.Start(servers.Options{
	ErrorLog: erl,
	InfoLog:  inl,
	Routes: append(
		its,
		routes.Route{
			Pattern: "GET /@statics",
			Handler: statics.NewRouteHandler(its),
		},
	),
})

func main() {
	if err := errors.Join(sre); err != nil {
		log.Fatal(err)
	}
}
