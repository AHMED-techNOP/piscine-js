function getAcceleration(object) {
    if ("f" in object && "m" in object && object.m != 0) {
        return object.f / object.m
    }
    if ("Δv" in object && "Δt" in object && object.Δt != 0) {
        return object.Δv / object.Δt
    }
    if ("d" in object && "t" in object && object.t != 0 ) {
        return (2 * object.d) / (object.t * object.t)
    }
    return "impossible"
}