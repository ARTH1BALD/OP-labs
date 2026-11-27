function iterate(object, callback) {
    for (const key of Object.keys(object)) {
        callback(key, object[key], object);
    }
}

function store(value) {
    return function () {
        return value;
    };
}

function isType(value, type) {
    if (type === Number) {
        return typeof value === 'number';
    }
    if (type === String) {
        return typeof value === 'string';
    }
    if (type === Boolean) {
        return typeof value === 'boolean';
    }
    if (type === BigInt) {
        return typeof value === 'bigint';
    }
    if (type === Symbol) {
        return typeof value === 'symbol';
    }
    if (type === Function) {
        return typeof value === 'function';
    }

    return value instanceof type;
}

function contract(fn, ...types) {
    if (typeof fn !== 'function') {
        throw new TypeError('The first argument must be a function');
    }
    if (types.length === 0) {
        throw new TypeError('A return type must be specified');
    }
    if (types.some((type) => typeof type !== 'function')) {
        throw new TypeError('Types must be constructors');
    }

    const argumentTypes = types.slice(0, -1);
    const returnType = types[types.length - 1];

    return function (...args) {
        if (args.length !== argumentTypes.length) {
            throw new TypeError(`Expected ${argumentTypes.length} arguments, received ${args.length}`);
        }

        for (let i = 0; i < argumentTypes.length; i++) {
            if (!isType(args[i], argumentTypes[i])) {
                throw new TypeError(`Argument ${i + 1} must be of type ${argumentTypes[i].name}`);
            }
        }

        const result = fn.apply(this, args);
        if (!isType(result, returnType)) {
            throw new TypeError(`Return value must be of type ${returnType.name}`);
        }

        return result;
    };
}

const object = { a: 1, b: 2, c: 3 };
iterate(object, (key, value) => {
    console.log({ key, value });
});

const read = store(5);
console.log(read());

const addNumbers = contract((a, b) => a + b, Number, Number, Number);
console.log(addNumbers(2, 3));

const concatStrings = contract((s1, s2) => s1 + s2, String, String, String);
console.log(concatStrings('Hello ', 'world!'));