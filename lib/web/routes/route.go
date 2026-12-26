package routes

import "main/lib/web/guards"

type Route struct {
	Pattern string
	Handler Handler
	Guards  []guards.Guard
}
