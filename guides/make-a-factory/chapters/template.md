# Keep one template

## Where do the differences between copies go?

Into the spec, never into a second template.

The Workforce renderer makes every role product from one folder, `templates/role-product`, and a catalog that says what each role is.

## How does the template mark what the spec fills in?

With placeholders, and a renderer that refuses to finish while one is left.

The product template's instructions file starts `# {{PRODUCT_NAME}} repository instructions`. If any placeholder is still there after rendering, the product renderer stops with "Product template contains an unresolved token."

## What if one kind of copy needs extra files?

Keep them as an overlay: a few files laid over the one template, not a copy of it.

The Workforce renderer lays the files in `templates/specialized-overlays/cfo` over its CFO product.

## What must a template never carry?

Anything the place it lands forbids, because every copy inherits it.

Hopper removed git hooks and push gates on 2026-11-14. The product renderer's version 3.0.0 makes products with none, and says products made by 2.x may still carry them. One of those, the Terms graph, still lists `.githooks/pre-commit` in its generation record.
