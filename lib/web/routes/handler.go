package routes

import (
	"net/http"

	"main/lib/web/scopes"
)

type Handler func(scope scopes.Scope, request *http.Request, writer http.ResponseWriter)
