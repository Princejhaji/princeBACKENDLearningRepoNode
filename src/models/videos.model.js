import mongoose , {Schema} from 'mongoose';
const videoSchema = new mongoose.Schema({
    videoFile : {
        type : String , //cloudinary url
        required : true
    },
    thumbnail : {
        required : true,
        type : String //cloudinary url
    },
    title : {
        type : String,
        required : true,
    },
    description : {
        type : String,
        required : true     
    },
    duration: {
        type : Number, //cloudinary url 
        required : true
    },
    views : {
        type : Number,
        default : 0
    },
    ispublished : {
        type : Boolean,
        default : true
    }, 
    owner: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    }


} , { timestamps: true })


export const Video = mongoose.model('Video' , videoSchema)