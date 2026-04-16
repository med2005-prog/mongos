require('dotenv').config();
const mongoose = require('mongoose');

// 1. الاتصال بقاعدة البيانات
// التحقق من وجود MONGO_URI في ملف .env
if (!process.env.MONGO_URI) {
  console.error("يرجى إضافة MONGO_URI إلى ملف .env");
} else {
  mongoose.connect(process.env.MONGO_URI, { 
    useNewUrlParser: true, 
    useUnifiedTopology: true 
  }).then(() => {
    console.log("تم الاتصال بقاعدة البيانات بنجاح");
  }).catch((err) => {
    console.error("خطأ في الاتصال بقاعدة البيانات:", err);
  });
}

// 2. إنشاء مخطط الشخصية (Person Schema)
const personSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  age: Number,
  favoriteFoods: [String]
});

// إنشاء نموذج الشخصية (Person Model)
const Person = mongoose.model('Person', personSchema);

// 3. إنشاء وحفظ سجل نموذج
const createAndSavePerson = (done) => {
  const person = new Person({
    name: "Ahmed",
    age: 25,
    favoriteFoods: ["Pizza", "Pasta"]
  });

  person.save((err, data) => {
    if (err) return console.error(err);
    done(null, data);
  });
};

// 4. إنشاء العديد من السجلات باستخدام Model.create()
const createManyPeople = (arrayOfPeople, done) => {
  Person.create(arrayOfPeople, (err, people) => {
    if (err) return console.error(err);
    done(null, people);
  });
};

// 5. البحث باستخدام Model.find()
const findPeopleByName = (personName, done) => {
  Person.find({ name: personName }, (err, personFound) => {
    if (err) return console.error(err);
    done(null, personFound);
  });
};

// 6. البحث عن مستند واحد باستخدام Model.findOne()
const findOneByFood = (food, done) => {
  Person.findOne({ favoriteFoods: food }, (err, personFound) => {
    if (err) return console.error(err);
    done(null, personFound);
  });
};

// 7. البحث بواسطة المعرف _id باستخدام Model.findById()
const findPersonById = (personId, done) => {
  Person.findById(personId, (err, personFound) => {
    if (err) return console.error(err);
    done(null, personFound);
  });
};

// 8. التحديث الكلاسيكي: بحث، تعديل، ثم حفظ
const findEditThenSave = (personId, done) => {
  const foodToAdd = "hamburger";

  Person.findById(personId, (err, person) => {
    if (err) return console.error(err);

    // إضافة الطعام المفضل الجديد
    person.favoriteFoods.push(foodToAdd);

    // حفظ التغييرات
    person.save((err, updatedPerson) => {
      if (err) return console.error(err);
      done(null, updatedPerson);
    });
  });
};

// 9. التحديث باستخدام findOneAndUpdate()
const findAndUpdate = (personName, done) => {
  const ageToSet = 20;

  Person.findOneAndUpdate(
    { name: personName }, 
    { age: ageToSet }, 
    { new: true }, 
    (err, updatedDoc) => {
      if (err) return console.error(err);
      done(null, updatedDoc);
    }
  );
};

// 10. حذف مستند واحد باستخدام findByIdAndRemove
const removeById = (personId, done) => {
  Person.findByIdAndRemove(personId, (err, removedDoc) => {
    if (err) return console.error(err);
    done(null, removedDoc);
  });
};

// 11. حذف العديد من المستندات باستخدام Model.remove()
const removeManyPeople = (done) => {
  const nameToRemove = "Mary";

  Person.remove({ name: nameToRemove }, (err, response) => {
    if (err) return console.error(err);
    done(null, response);
  });
};

// 12. تضييق نطاق الاستعلامات (Chain Search Query)
const queryChain = (done) => {
  const foodToSearch = "burrito";

  Person.find({ favoriteFoods: foodToSearch })
    .sort({ name: 1 })
    .limit(2)
    .select({ age: 0 })
    .exec((err, data) => {
      if (err) return console.error(err);
      done(null, data);
    });
};

// تصدير النماذج والوظائف لاستخدامها (اختياري حسب طبيعة المشروع)
module.exports = {
  Person,
  createAndSavePerson,
  createManyPeople,
  findPeopleByName,
  findOneByFood,
  findPersonById,
  findEditThenSave,
  findAndUpdate,
  removeById,
  removeManyPeople,
  queryChain
};
