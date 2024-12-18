const escapeStr = "` \\ / \" '";

const arr = [4, '2']
const obj = {
        str : "hello",
        num : 55,
        bool : true,
        undef :  undefined,
}
const nested = Object.freeze(
    {
    arr : Object.freeze([4, undefined, '2']),
    obj : Object.freeze({
        str : "helloo",
        num : 54,
        bool : true,
    })

}
)