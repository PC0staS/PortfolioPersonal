.PHONY: build deploy clean

build:
	bun run build

clean:
	rm -rf dist

deploy: build
	ansible-playbook -i inventory.ini deploy.yml --ask-become-pass