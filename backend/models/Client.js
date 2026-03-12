const mongoose = require("mongoose")

const clientSchema = new mongoose.Schema({

serialNumber:{
type:Number,
unique:true
},

idNumber:{
type:String,
required:true
},

clientType:{
type:String,
enum:[
"תושב ישראל",
"בנק / ספק",
"חברה ישראלית",
"חברה רשומה במדינה זרה",
"נשפ חברה",
"נשפ עוסק",
"עוסק מורשה",
"תושב אזור",
"תייר"
],
required:true
},

gender:{
type:String,
enum:["זכר","נקבה","חברה"]
},

fullName:{
type:String,
required:true
},

birthOrCompanyDate:{
type:Date
},

idType:{
type:String,
enum:[
"תעודת זהות",
"דרכון",
"חברה ישראלית",
"חברה זרה רשומה בישראל",
"חברה זרה שאינה רשומה בישראל",
"מספר תאגיד",
"תעודת מסע",
"מתי״ל",
"תמח״פ",
"עמותה"
]
},

address:{
type:String
},

city:{
type:String
},

country:{
type:String
},

zipCode:{
type:String
},

industry:{
type:String
},

occupation:{
type:String
},

expectedAnnualVolume:{
type:Number
},

phone:{
type:String
},

mobile:{
type:String
},

notes:{
type:String
},

createdBy:{
type:mongoose.Schema.Types.ObjectId,
ref:"User"
}

},{timestamps:true})


clientSchema.pre("save", async function () {

    if (this.isNew) {
  
      const lastClient = await this.constructor
        .findOne()
        .sort({ serialNumber: -1 })
  
      this.serialNumber = lastClient ? lastClient.serialNumber + 1 : 1
    }
  
  })
module.exports = mongoose.model("Client", clientSchema)