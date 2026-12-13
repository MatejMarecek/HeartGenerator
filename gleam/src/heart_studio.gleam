/// The browser calls this module from `web/app.js`.
/// Keeping the equations here makes the artwork independent of the interface.
@external(javascript, "./math.mjs", "sin")
fn sin(x: Float) -> Float

@external(javascript, "./math.mjs", "cos")
fn cos(x: Float) -> Float

@external(javascript, "./math.mjs", "to_float")
fn to_float(value: Int) -> Float

@external(javascript, "./math.mjs", "format_number")
fn format_number(value: Float) -> String

const pi = 3.141592653589793

/// Each variant is a named option, rather than a string that could be misspelled.
pub type Shape {
  Classic
  Ripple
  Flutter
  Bloom
  Ribbon
  Soft
  Orbit
  Petal
  Tilt
}

/// Translate the select element's value into a Gleam custom type.
pub fn shape_from_index(index: Int) -> Shape {
  case index {
    1 -> Ripple
    2 -> Flutter
    3 -> Bloom
    4 -> Ribbon
    5 -> Soft
    6 -> Orbit
    7 -> Petal
    8 -> Tilt
    _ -> Classic
  }
}

/// The original presets use different parameter ranges, measured in turns.
pub fn turns(shape: Shape) -> Int {
  case shape {
    Classic | Soft | Petal | Tilt -> 1
    Ribbon -> 2
    Ripple | Flutter | Bloom -> 4
    Orbit -> 16
  }
}

/// Calculate a point on the selected parametric curve at time `t`.
pub fn point(shape: Shape, t: Float) -> #(Float, Float) {
  case shape {
    Classic -> #(
      4.0 *. sin(t) *. sin(t) *. sin(t),
      3.0
        *. cos(t)
        -. 1.3
        *. cos(2.0 *. t)
        -. 0.6
        *. cos(3.0 *. t)
        -. 0.2
        *. cos(4.0 *. t),
    )
    Ripple -> #(
      3.5 *. sin(t) -. sin(3.0 *. t) +. 0.7 *. sin(29.25 *. t),
      4.0
        *. cos(t)
        -. 1.5
        *. cos(2.0 *. t)
        -. 0.6
        *. cos(3.0 *. t)
        -. 0.2
        *. cos(4.0 *. t),
    )
    Flutter -> #(
      3.5 *. sin(t) -. sin(3.0 *. t),
      4.0
        *. cos(t)
        -. 1.5
        *. cos(2.0 *. t)
        -. 0.6
        *. cos(3.0 *. t)
        -. 0.2
        *. cos(4.0 *. t)
        +. 0.7
        *. cos(29.25 *. t),
    )
    Bloom -> #(
      4.5 *. sin(t) -. sin(3.0 *. t) +. 0.8 *. sin(15.25 *. t),
      4.0
        *. cos(t)
        -. 1.5
        *. cos(2.0 *. t)
        -. 0.6
        *. cos(3.0 *. t)
        -. 0.3
        *. cos(4.0 *. t)
        +. 0.8
        *. cos(15.25 *. t),
    )
    Ribbon -> #(
      4.0 *. sin(t) -. sin(3.0 *. t) -. 0.2 *. cos(10.5 *. t),
      4.0
        *. cos(t)
        -. 2.0
        *. cos(2.0 *. t)
        -. cos(3.0 *. t)
        +. 0.15
        *. sin(8.0 *. t),
    )
    Soft -> #(
      5.0 *. sin(t) -. sin(3.0 *. t),
      5.0 *. cos(t) -. 1.5 *. cos(2.0 *. t) -. cos(3.0 *. t),
    )
    Orbit -> #(
      2.5 *. sin(t) -. 0.8 *. sin(3.0 *. t) +. 0.5 *. cos(36.0 *. t /. 7.0),
      2.7
        *. cos(t)
        -. cos(2.0 *. t)
        -. 0.5
        *. cos(3.0 *. t)
        +. 0.5
        *. sin(36.0 *. t /. 7.0),
    )
    Petal -> #(
      3.0 *. sin(sin(t)) -. sin(3.0 *. sin(t)),
      2.0 *. cos(t) -. cos(3.0 *. sin(t)),
    )
    Tilt -> #(
      3.0 *. sin(t) -. sin(3.0 *. t) +. 0.5 *. cos(t),
      3.3 *. cos(t) -. 1.5 *. cos(2.0 *. t) -. cos(3.0 *. t),
    )
  }
}

/// Build an SVG path by sampling the curve. Precision is points per turn.
/// The browser scales and positions these coordinates for display.
pub fn path(index: Int, precision: Int) -> String {
  let shape = shape_from_index(index)
  let precision = case precision {
    n if n < 12 -> 12
    n if n > 300 -> 300
    n -> n
  }
  let count = precision * turns(shape)
  let coordinates = sample(shape, precision, count, 0, [])
  "M " <> join_points(coordinates, "") <> " Z"
}

fn sample(
  shape: Shape,
  precision: Int,
  count: Int,
  index: Int,
  points: List(String),
) -> List(String) {
  case index >= count {
    True -> reverse(points, [])
    False -> {
      let t = 2.0 *. pi *. to_float(index) /. to_float(precision)
      let #(x, y) = point(shape, t)
      // SVG's y-axis points down, so negate y to put the heart upright.
      let coordinate = format_number(x) <> " " <> format_number(0.0 -. y)
      sample(shape, precision, count, index + 1, [coordinate, ..points])
    }
  }
}

fn reverse(items: List(a), result: List(a)) -> List(a) {
  case items {
    [] -> result
    [first, ..rest] -> reverse(rest, [first, ..result])
  }
}

fn join_points(points: List(String), result: String) -> String {
  case points {
    [] -> result
    [last] -> result <> last
    [first, ..rest] -> join_points(rest, result <> first <> " L ")
  }
}
