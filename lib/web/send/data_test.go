package send

import (
	"testing"

	"main/lib/web/mocks"
)

func TestData(t *testing.T) {
	_, w := mocks.NewExchange()
	if err := Data(w, []byte("hello world")); err != nil {
		t.Fatal("message should succeed")
	}
	if string(w.MockBytes) != "hello world" {
		t.Fatal("content should be hello world")
	}
}
