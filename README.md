# makefun-balanced-b4e41ffc-v1

[![make.fun competition](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-balanced-b4e41ffc.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-balanced-b4e41ffc?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-balanced-b4e41ffc)
[![make.fun rank](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-balanced-b4e41ffc/Zikri167/makefun-balanced-b4e41ffc-v1/rank.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-balanced-b4e41ffc/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-balanced-b4e41ffc)
[![make.fun reward](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-balanced-b4e41ffc/Zikri167/makefun-balanced-b4e41ffc-v1/reward.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-balanced-b4e41ffc?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-balanced-b4e41ffc)

A small Node program that checks, line by line, whether the round, square,
and curly brackets on each line open and close in the correct nested order.
Every other character is ignored, and each line is judged on its own, so an
unclosed bracket never carries over into the next line. The scan works on
raw bytes in a single pass, which keeps it fast on large inputs and safe
around multi-byte text.

## Running

Place a single input file with the .in extension in the /input directory,
then run:

    node /bot/main.ts

The program writes one answer per input line, either true or false, into a
matching .out file in the /output directory.

Entered on [make.fun](https://make.fun/?ref=63s6rw9w&utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-balanced-b4e41ffc).
