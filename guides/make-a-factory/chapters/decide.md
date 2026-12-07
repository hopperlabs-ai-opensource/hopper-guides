# Decide whether to build one

## When is it time to build a factory?

The third time you make the same thing by hand. This is the rule of three: two similar copies can stay as they are, but the third should become one shared thing.

The rule was popularised by Martin Fowler's book Refactoring and is credited to Don Roberts. Three copies are worth waiting for because more examples make the right design easier to see.

## When is it too early?

When you cannot yet say what differs from one copy to the next. Building too early risks the wrong abstraction, and every copy the factory makes inherits it.

Hopper's App Factory holds itself to this: it composes a shared block only after a second consumer's measured run has exercised it.

## When is a factory the wrong tool?

When a checklist would do. If each copy needs judgment more than identical files, write a guide instead.

Hopper's Key Pattern Library says not to build executable machinery when a prose checklist is sufficient and cheaper. A factory also does less than it seems: the Workforce renderer's own notes say it removes structural cloning, not research, qualification or proof. Hopper's Factory App puts it plainly: a generated scaffold is not a working application.

## How do I decide?

Answer three questions: how many copies you have made by hand, whether you can name what differs between them, and whether a checklist would be enough. Build now only with three copies, the differences named, and no checklist that would do.
