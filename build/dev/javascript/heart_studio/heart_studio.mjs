import {
  Empty as $Empty,
  List$Empty$const as $List$Empty$const,
  prepend as listPrepend,
  CustomType as $CustomType,
  divideFloat,
} from "./gleam.mjs";
import { sin, cos, to_float, format_number } from "./math.mjs";

export class Classic extends $CustomType {}
export const Shape$Classic$const = new Classic();
export const Shape$Classic = () => Shape$Classic$const;
export const Shape$isClassic = (value) => value instanceof Classic;

export class Ripple extends $CustomType {}
export const Shape$Ripple$const = new Ripple();
export const Shape$Ripple = () => Shape$Ripple$const;
export const Shape$isRipple = (value) => value instanceof Ripple;

export class Flutter extends $CustomType {}
export const Shape$Flutter$const = new Flutter();
export const Shape$Flutter = () => Shape$Flutter$const;
export const Shape$isFlutter = (value) => value instanceof Flutter;

export class Bloom extends $CustomType {}
export const Shape$Bloom$const = new Bloom();
export const Shape$Bloom = () => Shape$Bloom$const;
export const Shape$isBloom = (value) => value instanceof Bloom;

export class Ribbon extends $CustomType {}
export const Shape$Ribbon$const = new Ribbon();
export const Shape$Ribbon = () => Shape$Ribbon$const;
export const Shape$isRibbon = (value) => value instanceof Ribbon;

export class Soft extends $CustomType {}
export const Shape$Soft$const = new Soft();
export const Shape$Soft = () => Shape$Soft$const;
export const Shape$isSoft = (value) => value instanceof Soft;

export class Orbit extends $CustomType {}
export const Shape$Orbit$const = new Orbit();
export const Shape$Orbit = () => Shape$Orbit$const;
export const Shape$isOrbit = (value) => value instanceof Orbit;

export class Petal extends $CustomType {}
export const Shape$Petal$const = new Petal();
export const Shape$Petal = () => Shape$Petal$const;
export const Shape$isPetal = (value) => value instanceof Petal;

export class Tilt extends $CustomType {}
export const Shape$Tilt$const = new Tilt();
export const Shape$Tilt = () => Shape$Tilt$const;
export const Shape$isTilt = (value) => value instanceof Tilt;

const pi = 3.141592653589793;

/**
 * Translate the select element's value into a Gleam custom type.
 */
export function shape_from_index(index) {
  if (index === 1) {
    return Shape$Ripple$const;
  } else if (index === 2) {
    return Shape$Flutter$const;
  } else if (index === 3) {
    return Shape$Bloom$const;
  } else if (index === 4) {
    return Shape$Ribbon$const;
  } else if (index === 5) {
    return Shape$Soft$const;
  } else if (index === 6) {
    return Shape$Orbit$const;
  } else if (index === 7) {
    return Shape$Petal$const;
  } else if (index === 8) {
    return Shape$Tilt$const;
  } else {
    return Shape$Classic$const;
  }
}

/**
 * The original presets use different parameter ranges, measured in turns.
 */
export function turns(shape) {
  if (shape instanceof Classic) {
    return 1;
  } else if (shape instanceof Ripple) {
    return 4;
  } else if (shape instanceof Flutter) {
    return 4;
  } else if (shape instanceof Bloom) {
    return 4;
  } else if (shape instanceof Ribbon) {
    return 2;
  } else if (shape instanceof Soft) {
    return 1;
  } else if (shape instanceof Orbit) {
    return 16;
  } else if (shape instanceof Petal) {
    return 1;
  } else {
    return 1;
  }
}

/**
 * Calculate a point on the selected parametric curve at time `t`.
 */
export function point(shape, t) {
  if (shape instanceof Classic) {
    return [
      ((4.0 * sin(t)) * sin(t)) * sin(t),
      (((3.0 * cos(t)) - (1.3 * cos(2.0 * t))) - (0.6 * cos(3.0 * t))) - (0.2 * cos(
        4.0 * t,
      )),
    ];
  } else if (shape instanceof Ripple) {
    return [
      ((3.5 * sin(t)) - sin(3.0 * t)) + (0.7 * sin(29.25 * t)),
      (((4.0 * cos(t)) - (1.5 * cos(2.0 * t))) - (0.6 * cos(3.0 * t))) - (0.2 * cos(
        4.0 * t,
      )),
    ];
  } else if (shape instanceof Flutter) {
    return [
      (3.5 * sin(t)) - sin(3.0 * t),
      ((((4.0 * cos(t)) - (1.5 * cos(2.0 * t))) - (0.6 * cos(3.0 * t))) - (0.2 * cos(
        4.0 * t,
      ))) + (0.7 * cos(29.25 * t)),
    ];
  } else if (shape instanceof Bloom) {
    return [
      ((4.5 * sin(t)) - sin(3.0 * t)) + (0.8 * sin(15.25 * t)),
      ((((4.0 * cos(t)) - (1.5 * cos(2.0 * t))) - (0.6 * cos(3.0 * t))) - (0.3 * cos(
        4.0 * t,
      ))) + (0.8 * cos(15.25 * t)),
    ];
  } else if (shape instanceof Ribbon) {
    return [
      ((4.0 * sin(t)) - sin(3.0 * t)) - (0.2 * cos(10.5 * t)),
      (((4.0 * cos(t)) - (2.0 * cos(2.0 * t))) - cos(3.0 * t)) + (0.15 * sin(
        8.0 * t,
      )),
    ];
  } else if (shape instanceof Soft) {
    return [
      (5.0 * sin(t)) - sin(3.0 * t),
      ((5.0 * cos(t)) - (1.5 * cos(2.0 * t))) - cos(3.0 * t),
    ];
  } else if (shape instanceof Orbit) {
    return [
      ((2.5 * sin(t)) - (0.8 * sin(3.0 * t))) + (0.5 * cos(((36.0 * t)) / 7.0)),
      (((2.7 * cos(t)) - cos(2.0 * t)) - (0.5 * cos(3.0 * t))) + (0.5 * sin(
        ((36.0 * t)) / 7.0,
      )),
    ];
  } else if (shape instanceof Petal) {
    return [
      (3.0 * sin(sin(t))) - sin(3.0 * sin(t)),
      (2.0 * cos(t)) - cos(3.0 * sin(t)),
    ];
  } else {
    return [
      ((3.0 * sin(t)) - sin(3.0 * t)) + (0.5 * cos(t)),
      ((3.3 * cos(t)) - (1.5 * cos(2.0 * t))) - cos(3.0 * t),
    ];
  }
}

function join_points(loop$points, loop$result) {
  while (true) {
    let points = loop$points;
    let result = loop$result;
    if (points instanceof $Empty) {
      return result;
    } else {
      let $ = points.tail;
      if ($ instanceof $Empty) {
        let last = points.head;
        return result + last;
      } else {
        let first = points.head;
        let rest = $;
        loop$points = rest;
        loop$result = (result + first) + " L ";
      }
    }
  }
}

function reverse(loop$items, loop$result) {
  while (true) {
    let items = loop$items;
    let result = loop$result;
    if (items instanceof $Empty) {
      return result;
    } else {
      let first = items.head;
      let rest = items.tail;
      loop$items = rest;
      loop$result = listPrepend(first, result);
    }
  }
}

function sample(loop$shape, loop$precision, loop$count, loop$index, loop$points) {
  while (true) {
    let shape = loop$shape;
    let precision = loop$precision;
    let count = loop$count;
    let index = loop$index;
    let points = loop$points;
    let $ = index >= count;
    if ($) {
      return reverse(points, $List$Empty$const);
    } else {
      let t = divideFloat(((2.0 * pi) * to_float(index)), to_float(precision));
      let $1 = point(shape, t);
      let x = $1[0];
      let y = $1[1];
      let coordinate = (format_number(x) + " ") + format_number(0.0 - y);
      loop$shape = shape;
      loop$precision = precision;
      loop$count = count;
      loop$index = index + 1;
      loop$points = listPrepend(coordinate, points);
    }
  }
}

/**
 * Build an SVG path by sampling the curve. Precision is points per turn.
 * The browser scales and positions these coordinates for display.
 */
export function path(index, precision) {
  let shape = shape_from_index(index);
  let _block;
  {
    let n = precision;
    if (n < 12) {
      _block = 12;
    } else {
      let n$1 = precision;
      if (n$1 > 300) {
        _block = 300;
      } else {
        _block = precision;
      }
    }
  }
  let precision$1 = _block;
  let count = precision$1 * turns(shape);
  let coordinates = sample(shape, precision$1, count, 0, $List$Empty$const);
  return ("M " + join_points(coordinates, "")) + " Z";
}
