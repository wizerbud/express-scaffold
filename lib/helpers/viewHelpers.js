import pkg from 'handlebars'

const {escapeExpression, SafeString} = pkg

export default {
    section: function (name, options) {
        if (!this._sections) this._sections = {}
        this._sections[name] = options.fn(this)
        return null
    },
    currentYear: () => new Date().getFullYear(),
    currentMonth: () => new Date().getMonth() + 1,
    link: (url, text) => {
        const escapedUrl = escapeExpression(url)
        let escapedText = escapeExpression(text)
        return new SafeString(`<a href="${escapedUrl}">${escapedText}</a>`)
    }
}
