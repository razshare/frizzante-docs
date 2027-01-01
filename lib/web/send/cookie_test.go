package send

import (
	"testing"

	"main/lib/web/mocks"
)

func TestCookie(t *testing.T) {
	_, w := mocks.NewExchange()
	Cookie(w, "cookie", "monster")
	if w.MockHeader.Get("Set-Cookie") != "cookie=monster; Path=/; HttpOnly" {
		t.Fatal("cookie should be monster")
	}
}
