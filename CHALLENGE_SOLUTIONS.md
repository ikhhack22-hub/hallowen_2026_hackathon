# Trial I — Challenge Solutions (PHP)

These are reference solutions for the 10 challenges in **Trial I: The Lost Ingredients**.
They are written in simple PHP so you can revise syntax and understand each idea.

---

## Challenge 01 — Dragon Blood (`greatest_power`)

**Goal:** Return the largest number in the array.

**PHP concepts:** functions, variables, `foreach`, `if`, `return`.

```php
function greatest_power($nums) {
    $max = $nums[0];

    foreach ($nums as $n) {
        if ($n > $max) {
            $max = $n;
        }
    }

    return $max;
}
```

---

## Challenge 02 — Moon Dust (`min_moon_rate`)

**Goal:** Return the minimum whole-number rate per night to finish all dust in time.
Formula: `ceil(total / nights)`.

**PHP concepts:** `array_sum()`, division, `ceil()`, type cast.

```php
function min_moon_rate($piles, $nights) {
    $total = array_sum($piles);
    $rate = $total / $nights;

    return (int) ceil($rate);
}
```

---

## Challenge 03 — Witch's Herb (`herb_spread_nights`)

**Goal:** Count how many plots have value `1` (fertile soil).

**PHP concepts:** nested `foreach`, counters, comparison.

```php
function herb_spread_nights($grid) {
    $count = 0;

    foreach ($grid as $row) {
        foreach ($row as $cell) {
            if ($cell === 1) {
                $count++;
            }
        }
    }

    return $count;
}
```

---

## Challenge 04 — Phoenix Feather (`max_phoenix_flame`)

**Goal:** Return the sum of all positive ember values.

**PHP concepts:** `foreach`, `if`, `+=` accumulator.

```php
function max_phoenix_flame($embers) {
    $sum = 0;

    foreach ($embers as $e) {
        if ($e > 0) {
            $sum += $e;
        }
    }

    return $sum;
}
```

---

## Challenge 05 — Spider Venom (`longest_web_run`)

**Goal:** Return the length of the longest streak of the same value in a row.

**PHP concepts:** `for` loop, `count()`, array indexing, tracking state.

```php
function longest_web_run($strands) {
    $best = 1;
    $current = 1;

    for ($i = 1; $i < count($strands); $i++) {
        if ($strands[$i] === $strands[$i - 1]) {
            $current++;
            if ($current > $best) {
                $best = $current;
            }
        } else {
            $current = 1;
        }
    }

    return $best;
}
```

---

## Challenge 06 — Ghost Essence (`haunted_stretches`)

**Goal:** Count how many values in `$echoes` are exactly equal to `$target`.

**PHP concepts:** `foreach`, comparison, counter.

```php
function haunted_stretches($echoes, $target) {
    $count = 0;

    foreach ($echoes as $echo) {
        if ($echo === $target) {
            $count++;
        }
    }

    return $count;
}
```

---

## Challenge 07 — Crystal Shard (`missing_facet`)

**Goal:** Find the one missing number from the range `0..n`.

**PHP concepts:** `count()`, `array_sum()`, arithmetic.

```php
function missing_facet($facets) {
    $n = count($facets);
    $expected = $n * ($n + 1) / 2;
    $actual = array_sum($facets);

    return (int) ($expected - $actual);
}
```

---

## Challenge 08 — Vampire Fang (`is_marked_palindrome`)

**Goal:** Return `true` if the string is a palindrome (ignoring case and spaces), else `false`.

**PHP concepts:** strings, `strtolower()`, `str_replace()`, `strrev()`, boolean return.

```php
function is_marked_palindrome($marks) {
    $s = strtolower($marks);
    $s = str_replace(' ', '', $s);
    $rev = strrev($s);

    return $s === $rev;
}
```

---

## Challenge 09 — Forbidden Mushroom (`max_spores`)

**Goal:** Take as many mushrooms as possible without exceeding the weight limit (pick lightest first).

**PHP concepts:** `sort()`, `foreach`, `break`, accumulators.

```php
function max_spores($weights, $limit) {
    sort($weights);

    $total = 0;
    $count = 0;

    foreach ($weights as $w) {
        if ($total + $w > $limit) {
            break;
        }
        $total += $w;
        $count++;
    }

    return $count;
}
```

---

## Challenge 10 — Dark Matter (`dark_matter_circuit`)

**Goal:** Return the total cost of the circuit `0 -> 1 -> 2 -> ... -> n-1 -> 0`.

**PHP concepts:** `for` loop, `count()`, 2D arrays (`$cost[$i][$j]`).

```php
function dark_matter_circuit($cost) {
    $n = count($cost);

    if ($n <= 1) {
        return 0;
    }

    $total = 0;

    for ($i = 0; $i < $n - 1; $i++) {
        $total += $cost[$i][$i + 1];
    }

    // close the circuit: last fragment back to the first
    $total += $cost[$n - 1][0];

    return $total;
}
```

---

## Quick PHP Syntax Revision

- **Variable:** `$name = 10;`
- **Function:** `function myFunc($arg) { return $arg; }`
- **If / else:** `if ($x > 0) { ... } else { ... }`
- **For loop:** `for ($i = 0; $i < count($arr); $i++) { ... }`
- **Foreach loop:** `foreach ($arr as $value) { ... }`
- **Array:** `$arr = [1, 2, 3];` (access: `$arr[0]`)
- **2D array:** `$grid[0][1]`
- **Useful built-ins:** `count()`, `array_sum()`, `sort()`, `strtolower()`, `str_replace()`, `strrev()`, `ceil()`
- **Boolean:** `true` / `false`
- **Comparison:** `===` (equal), `!==` (not equal), `>`, `<`, `>=`, `<=`

Tip: Run the sample tests with the **Run** button before pressing **Submit**.
