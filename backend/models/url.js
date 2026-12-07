const {model , Schema} = require('mongoose')
const urlScheam = new Schema({
    originalurl:{
        type :String,
        required:true
    },
    shortID:{
         type :String,
        required:true,
        unique:true
    },
    clicks  :{
        type : Number,
        default:0
    }
},{timestamps : true})

module.exports = model('url' , urlScheam)