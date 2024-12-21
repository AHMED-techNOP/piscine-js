function nasa(N) {
    let s = ""
    for (let i = 0; i < N; i++) {
        if (((i+1)%5 == 0)&&((i+1)%3 == 0)){
            s += "NASA"
            if (i != N-1) {
             s += " "
             }
            continue
        }
        if ((i+1)%5 == 0){
            s += "SA"
            if (i != N-1) {
                s += " "
                }
            continue
        }
        if ((i+1)%3 == 0){
            s += "NA"
            if (i != N-1) {
                s += " "
                }
            continue
        }
        s += (i+1)
        if (i != N-1) {
            s += " "
            }
    }
    return s
}
console.log(nasa(30));
