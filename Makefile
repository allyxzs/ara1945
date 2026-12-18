.PHONY: build test demo grafico serve assets check clean
build:
	./bin/ara1945 --version
test:
	node --test tests/*.test.ts
demo:
	./bin/ara1945 demo
grafico:
	./bin/ara1945 grafico assets/grafico.svg
serve:
	./bin/ara1945 serve
assets:
	python3 tools/make_assets.py
check: test
	./bin/ara1945 grafico /tmp/ara1945-grafico-check.svg
	diff assets/grafico.svg /tmp/ara1945-grafico-check.svg
	./bin/ara1945 demo > /dev/null
	./bin/ara1945 plate exemplo/plate.json > /dev/null
clean:
	rm -rf node_modules dist __pycache__ tools/__pycache__
