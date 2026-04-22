const toasts = []

function toast(message) {
    const toast = {
        type: "default",
        message
    }
    toasts.push(toast)
}

toast.success = function (message) {
    const toast = {
        type: "success",
        message
    }
    toasts.push(toast)
}

toast.error = function (message) {
    const toast = {
        type: "error",
        message
    }
    toasts.push(toast)
}

toast.dismissAll = function () {

    toasts.length = 0
}

toast('hello')
toast.success('file saved')
toast.error('something went wrong')
console.log("The current toasts: ", toasts)
toast.dismissAll()
console.log("Toasts after clear all: ", toasts) 