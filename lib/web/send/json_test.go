package send

import (
	"testing"

	"main/lib/web/mocks"
)

func TestJson(t *testing.T) {
	type Payload struct {
		Key string `json:"key"`
	}
	_, writer := mocks.NewExchange()
	if err := Json(writer, Payload{Key: "value"}); err != nil {
		t.Fatal("json encoding should succeed")
	}
	if string(writer.MockBytes) != `{"key":"value"}` {
		t.Fatal("content should be json")
	}
}
