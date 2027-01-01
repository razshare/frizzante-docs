package routes

import (
	"net/http"

	"main/lib/web/scopes"
)

type Handler func(s scopes.Scope, r *http.Request, w http.ResponseWriter)
