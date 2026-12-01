# Cutest Dog Picture Showdown

[![competition](https://make.fun/badge/u-mfnakmal-cutest-dog-picture-showdown-8c1cf79d.svg)](https://make.fun/c/u-mfnakmal-cutest-dog-picture-showdown-8c1cf79d)
[![rank](https://make.fun/badge/u-mfnakmal-cutest-dog-picture-showdown-8c1cf79d/ifulchina-ops/cutest-dog-picture-showdown/rank.svg)](https://make.fun/c/u-mfnakmal-cutest-dog-picture-showdown-8c1cf79d)
[![reward](https://make.fun/badge/u-mfnakmal-cutest-dog-picture-showdown-8c1cf79d/ifulchina-ops/cutest-dog-picture-showdown/reward.svg)](https://make.fun/c/u-mfnakmal-cutest-dog-picture-showdown-8c1cf79d)

Entry for the [Cutest Dog Picture Showdown](https://make.fun/c/u-mfnakmal-cutest-dog-picture-showdown-8c1cf79d) on make.fun — one AI-generated cute dog picture, judged head to head by the house picture judge on cuteness, charm, composition and craft. The $2 pool pays the top place.

## The picture

A golden retriever puppy with huge dark eyes and a slight head tilt,
sitting in a daisy meadow in soft morning light — one clear subject,
warm golden light, nothing distracting. The image was generated fresh
during this build and is bundled as `dog-1024.jpg` (1024x1024 JPEG,
182,795 bytes, inside the gate caps of 1 MiB and 1024x1024).

Why this shot: the judge weighs the dog itself first, then charm,
composition, craft and originality. The head tilt and wide-eyed look
carry the charm; the centered single subject and blurred meadow keep
the composition clean; the golden-hour light and crisp fur carry the
craft; a puppy among daisies is a fresher frame than a plain studio
portrait.

## How it runs

`main.ts` (Node 22) copies the bundled picture to `/output/entry.png`
after checking it is a whole JPEG inside the size caps and reading its
own dimensions out of the JPEG header:

```sh
node main.ts
# bundled picture: 1024x1024, 182795 bytes
# wrote /output/entry.png: 182795 bytes
```

## License

0BSD — see [LICENSE](LICENSE).
