// Command sitedemo writes the examples that come with GoViz as the JSON that its screen gets
// from Go. scripts/update-demo.sh copies this file into a checkout of GoViz and runs it there.
package main

import (
	"encoding/json"
	"log"
	"os"
	"path/filepath"

	"github.com/kenshin579/goviz/internal/sample"
)

func main() {
	for _, name := range []string{"pool", "pipeline", "sieve", "mutex", "leak", "cancel"} {
		summary, err := sample.Load(name)
		if err != nil {
			log.Fatal(err)
		}
		data, err := json.Marshal(map[string]any{"path": "", "example": name, "summary": summary})
		if err != nil {
			log.Fatal(err)
		}
		if err := os.WriteFile(filepath.Join(os.Args[1], name+".json"), data, 0o644); err != nil {
			log.Fatal(err)
		}
	}
}
