cp = cp -P --preserve=all
version := $(shell jq -r '.version' '../../package.json')
patch_package = sed -Ei 's/"@(react-foundry)\/([^"]+)": "workspace:.+"/"@\1\/\2": "$(version)"/'
no_workspace_ranges = ! grep -rn --include='package.json' '"workspace:'
strip_package = jq '{ scripts: .scripts, dependencies: .dependencies, devDependencies: .devDependencies }'
build_dir = ./build
dist_dir = ./dist
source_dir = ../..
target_dir = $(build_dir)/skel
ci_sources := $(wildcard \
	$(source_dir)/.github/actions/*/* \
	$(source_dir)/.github/workflows/analysis.yml \
	$(source_dir)/.github/workflows/deploy-to-netlify.yml \
	$(source_dir)/.github/workflows/deploy-to-heroku.yml \
	$(source_dir)/.github/workflows/publish.yml \
	$(source_dir)/.jest/*.cjs \
	$(source_dir)/.jest/*/* \
	$(source_dir)/cypress.config.js \
	$(source_dir)/jest.config.base.js \
)
sources := $(wildcard \
  $(ci_sources) \
	$(source_dir)/.cypress/*/* \
	$(source_dir)/.gitignore \
	$(source_dir)/.jest/*/* \
	$(source_dir)/.npm/* \
	$(source_dir)/apps/storybook/.gitignore \
	$(source_dir)/apps/storybook/package.json \
	$(source_dir)/apps/storybook/README.md \
	$(source_dir)/apps/storybook/tsconfig.json \
	$(source_dir)/apps/storybook/vite.config.ts \
	$(source_dir)/apps/storybook/src/app.scss \
	$(source_dir)/apps/storybook/src/decorators.tsx \
	$(source_dir)/apps/storybook/src/main.ts \
	$(source_dir)/apps/storybook/src/manager.ts \
	$(source_dir)/apps/storybook/src/preview.ts \
	$(source_dir)/apps/README.md \
	$(source_dir)/babel.config.cjs \
	$(source_dir)/cypress.config.js \
	$(source_dir)/components/README.md \
	$(source_dir)/docs/about.md \
	$(source_dir)/docs/contributing.md \
	$(source_dir)/docs/get-started.md \
	$(source_dir)/docs/working-on-your-project.md \
	$(source_dir)/jest.config*.cjs \
	$(source_dir)/lib/README.md \
	$(source_dir)/pnpm-lock-committed.yaml \
	$(source_dir)/pnpm-workspace.yaml \
	$(source_dir)/tsconfig*.json \
)
docs_app = docs
docs_source_dir = $(source_dir)/apps/$(docs_app)
docs_target_dir = $(target_dir)/apps/docs
docs_sources := $(wildcard \
	$(docs_source_dir)/src/app/root.tsx \
	$(docs_source_dir)/src/app/routes/components.tsx \
	$(docs_source_dir)/src/app/routes/components.$$id.tsx \
	$(docs_source_dir)/src/app/routes/components._index.tsx \
	$(docs_source_dir)/src/app/routes/contributing.tsx \
	$(docs_source_dir)/src/app/routes/get-started.tsx \
	$(docs_source_dir)/src/app/routes/sitemap.tsx \
	$(docs_source_dir)/src/app/routes/styles.tsx \
	$(docs_source_dir)/src/app/routes/styles.$$id.tsx \
	$(docs_source_dir)/src/app/routes/styles._index.tsx \
	$(docs_source_dir)/src/app/routes/working-on-your-project.tsx \
	$(docs_source_dir)/src/app/routes/_index.tsx \
	$(docs_source_dir)/src/app/stories.ts \
	$(docs_source_dir)/vite.config.ts \
)
ci_deps = $(patsubst $(source_dir)/%,$(target_dir)/%,$(ci_sources))
skel_deps = \
	$(ci_deps) \
	$(target_dir)/.github/workflows/change-assurance.yml \
	$(target_dir)/.github/workflows/deploy.yml \
	$(patsubst $(source_dir)/%,$(target_dir)/%,$(sources)) \
	$(patsubst $(docs_source_dir)/%,$(docs_target_dir)/%,$(docs_sources)) \
	$(target_dir)/plopfile.js \
	$(docs_target_dir)/package.json
plopfile = $(target_dir)/plopfile.js

.PHONY: all clean

all: \
	$(dist_dir)/skel.tar \
	$(dist_dir)/skel-prototype.tar \
	$(dist_dir)/package.base.json

clean:
	rm -rf build dist

$(dist_dir)/package.base.json: $(source_dir)/package.json
	mkdir -p '$(@D)'
	$(strip_package) '$(<)' > '$(@)'
	$(patch_package) '$(@)'

$(build_dir)/skel-prototype/package.json: $(build_dir)/skel-prototype/tsconfig.orig.json

$(build_dir)/skel-prototype/tsconfig.orig.json: $(plopfile) $(target_dir)/.github/workflows/change-assurance.yml $(ci_deps)
	./node_modules/.bin/plop --plopfile '$(plopfile)' app 'docs' 'Documentation' 'Documentation website.'
	$(cp) -r '$(target_dir)/apps/docs/' '$(@D)'
	$(cp) -r '$(target_dir)/.github/' '$(@D)/.github'
	$(cp) -r '$(target_dir)/.jest/' '$(@D)/.jest'
	$(cp) '$(target_dir)/cypress.config.js' '$(@D)'
	$(cp) '$(target_dir)/jest.config.base.cjs' '$(@D)/jest.config.base.cjs'
	sed -i 's/..\/..\/jest.config.base/.\/jest.config.base/' '$(@D)/jest.config.cjs'
	rm '$(@D)/README.md' '$(@D)/src/app/config.ts' '$(@D)/.github/actions/setup/action.yml' '$(@D)/.github/workflows/change-assurance.yml' '$(@D)/.github/workflows/deploy.yml'
	mv '$(@D)/tsconfig.json' '$(@)'

$(build_dir)/skel-prototype/tsconfig.json: $(build_dir)/skel-prototype/tsconfig.orig.json $(source_dir)/tsconfig.vite.json $(source_dir)/tsconfig.json
	mkdir -p '$(@D)'
	jq -s '.[2] * .[1] * .[0] | del(.extends)' '$(<)' '$(word 2,$^)' '$(word 3,$^)' > '$(@)'
	rm '$(<)'

$(build_dir)/package.app.json: $(build_dir)/skel-prototype/package.json $(docs_source_dir)
	rm '$(docs_target_dir)/vite.config.ts' '$(docs_target_dir)/src/app/routes/'* '$(docs_target_dir)/src/app/root.tsx'
	mv '$(docs_target_dir)/package.json' '$(@)'

$(build_dir)/package.docs.json: $(docs_source_dir)/package.json
	mkdir -p '$(@D)'
	jq '{ dependencies: .dependencies, peerDependencies: .peerDependencies, devDependencies: .devDependencies }' '$(<)' > '$(@)'
	$(patch_package) '$(@)'

$(dist_dir)/skel.tar: $(skel_deps)
	mkdir -p '$(@D)'
	$(no_workspace_ranges) '$(target_dir)'
	cd 'build/' && tar -cf '../$(@)' 'skel/'

$(dist_dir)/skel-prototype.tar: $(build_dir)/skel-prototype/package.json $(build_dir)/skel-prototype/tsconfig.json
	mkdir -p '$(@D)'
	$(no_workspace_ranges) '$(build_dir)/skel-prototype'
	cd 'build/' && tar -cf '../$(@)' 'skel-prototype/'

$(docs_target_dir)/package.json: $(build_dir)/package.app.json $(build_dir)/package.docs.json
	jq -s '.[0] * .[1]' $(^) > '$(@)'

$(docs_target_dir)/%: $(docs_source_dir)/% $(docs_target_dir)/package.json
	mkdir -p '$(@D)'
	$(cp) '$(<)' '$(@D)'

$(target_dir)/%/package.json: $(source_dir)/%/package.json
	mkdir -p '$(@D)'
	$(cp) '$(<)' '$(@D)'
	$(patch_package) '$(@)'

$(target_dir)/.github/workflows/change-assurance.yml: $(source_dir)/.github/workflows/change-assurance.yml
	mkdir -p '$(@D)'
	sed 's/app: \[.*\]/app: []/' '$(<)' > '$(@)'

$(target_dir)/.github/workflows/deploy.yml: $(source_dir)/.github/workflows/deploy.yml
	mkdir -p '$(@D)'
	sed -n '/deploy-/q;p' '$(<)' > '$(@)'

$(plopfile): $(source_dir)/plopfile.js
	mkdir -p '$(@D)'
	$(cp) '$(<)' '$(@D)'

$(target_dir)/%: $(source_dir)/%
	mkdir -p '$(@D)'
	$(cp) '$(<)' '$(@D)'
