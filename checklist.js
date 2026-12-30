/* HELLO 2.6: reference checklist, not confirmed 2027/28 requirements. */
window.HELLO_DOC_CHECKLIST = {
  "checkedAt": "2026-12-30",
  "description": "Чек-лист для самопроверки по опубликованному перечню КТ МТУСИ. Выбирай только свою категорию и применимые дополнительные пункты. Чекбокс подтверждает лишь твою личную отметку готовности; он не означает, что колледж проверил документ или принимает заявление. В приложение не вводятся ФИО, номера документов, фотографии, их содержимое или файлы. Состояние чек-листа хранится локально; при выгрузке используй только перечень и отметки.",
  "current": {
    "year": "2027/28",
    "status": "Условия не подтверждены",
    "note": "По состоянию на 30.12.2026 отдельный опубликованный перечень документов и правила новой кампании 2027/28 не найдены. Перед оформлением и подачей обязательно перепроверь обновления у приёмной комиссии.",
    "source": "https://ct.mtuci.ru/abitur/documents_for_admission/",
    "ruleSource": "https://ct.mtuci.ru/abitur/pravila-priema/"
  },
  "reference": {
    "year": "2026/27",
    "status": "Справочный перечень предыдущей кампании",
    "note": "Официальная страница документов прочитана 30.12.2026; отдельная дата утверждения комплекта в её тексте не указана. В меню абитуриента действующие материалы относятся к 2026/27. Этот список — ориентир, не утверждённые условия 2027/28.",
    "source": "https://ct.mtuci.ru/abitur/documents_for_admission/"
  },
  "groups": [
    {
      "id": "rf-fulltime",
      "title": "Основной список · РФ, очная форма",
      "applicability": "Граждане Российской Федерации, очное обучение",
      "note": "Опубликованный колледжем перечень для очной формы. Перед подачей сверь обновлённый список на свой год.",
      "items": [
        {
          "id": "rf-full-passport",
          "label": "Паспорт поступающего",
          "note": "В опубликованном перечне просят копии страниц 2, 3 и 5.",
          "source": "https://ct.mtuci.ru/abitur/documents_for_admission/",
          "conditional": false
        },
        {
          "id": "rf-full-attestat",
          "label": "Документ об образовании с приложением",
          "note": "Оригинал либо заверенная копия, включая оценки. Формат подачи на новый год уточни.",
          "source": "https://ct.mtuci.ru/abitur/documents_for_admission/",
          "conditional": false
        },
        {
          "id": "rf-full-photo",
          "label": "4 фотографии 3×4 см",
          "note": "Цветные, матовые, с подписью на обороте согласно перечню.",
          "source": "https://ct.mtuci.ru/abitur/documents_for_admission/",
          "conditional": false
        },
        {
          "id": "rf-full-snils",
          "label": "СНИЛС",
          "note": "Указан в опубликованном списке колледжа. Требование на 2027/28 отдельно ещё не подтверждено.",
          "source": "https://ct.mtuci.ru/abitur/documents_for_admission/",
          "conditional": false
        },
        {
          "id": "rf-full-med",
          "label": "Медицинская справка 086/у",
          "note": "Указана в опубликованном списке очной формы; на странице указан срок действия 6 месяцев. Не оформляй слишком рано до уточнения новой кампании.",
          "source": "https://ct.mtuci.ru/abitur/documents_for_admission/",
          "conditional": false
        }
      ]
    },
    {
      "id": "rf-parttime",
      "title": "Основной список · РФ, очно-заочно или заочно",
      "applicability": "Граждане Российской Федерации, очно-заочное или заочное обучение",
      "note": "На официальной странице перечислен отдельный набор документов для этих форм. Проверь, есть ли приём на выбранную форму в твоём году.",
      "items": [
        {
          "id": "rf-part-passport",
          "label": "Паспорт поступающего",
          "note": "Опубликованный перечень этой формы не уточняет номера страниц для копии.",
          "source": "https://ct.mtuci.ru/abitur/documents_for_admission/",
          "conditional": false
        },
        {
          "id": "rf-part-attestat",
          "label": "Документ об образовании",
          "note": "Оригинал или заверенная копия согласно перечню.",
          "source": "https://ct.mtuci.ru/abitur/documents_for_admission/",
          "conditional": false
        },
        {
          "id": "rf-part-photo",
          "label": "4 фотографии 3×4 см",
          "note": "Другие требования к фотографиям на новой кампании уточни.",
          "source": "https://ct.mtuci.ru/abitur/documents_for_admission/",
          "conditional": false
        },
        {
          "id": "rf-part-med",
          "label": "Медицинская справка 086/у",
          "note": "Указана в перечне для очно-заочной и заочной формы; условия на 2027/28 отдельно не подтверждены.",
          "source": "https://ct.mtuci.ru/abitur/documents_for_admission/",
          "conditional": false
        },
        {
          "id": "rf-part-snils",
          "label": "Копия СНИЛС",
          "note": "Указана для этой формы обучения. Не вводи номер в мини-приложение.",
          "source": "https://ct.mtuci.ru/abitur/documents_for_admission/",
          "conditional": false
        },
        {
          "id": "rf-part-name",
          "label": "Документ о смене имени или фамилии",
          "note": "Только если ФИО в документе об образовании отличаются от удостоверения личности.",
          "source": "https://ct.mtuci.ru/abitur/documents_for_admission/",
          "conditional": true
        }
      ]
    },
    {
      "id": "foreign",
      "title": "Основной список · иностранные граждане",
      "applicability": "Иностранные граждане, лица без гражданства и соотечественники за рубежом; все формы обучения",
      "note": "Перечень отдельный. Условия зависят от страны, статуса и документа об образовании. Сверяй применимость и оформление с приёмной комиссией, прежде чем собирать бумаги.",
      "items": [
        {
          "id": "foreign-identity",
          "label": "Документ, удостоверяющий личность",
          "note": "Копия и официально заверенный перевод в соответствии с требованиями.",
          "source": "https://ct.mtuci.ru/abitur/documents_for_admission/",
          "conditional": false
        },
        {
          "id": "foreign-attestat",
          "label": "Иностранный документ об образовании с приложением",
          "note": "Оригинал; подтверждение признания образования — когда оно требуется.",
          "source": "https://ct.mtuci.ru/abitur/documents_for_admission/",
          "conditional": false
        },
        {
          "id": "foreign-translation",
          "label": "Заверенный перевод документа об образовании",
          "note": "Перевод на русский язык документа и приложения к нему.",
          "source": "https://ct.mtuci.ru/abitur/documents_for_admission/",
          "conditional": false
        },
        {
          "id": "foreign-photo",
          "label": "4 фотографии 3×4 см",
          "note": "В списке указаны цветные матовые фото с подписью.",
          "source": "https://ct.mtuci.ru/abitur/documents_for_admission/",
          "conditional": false
        },
        {
          "id": "foreign-med",
          "label": "Медицинская справка 086/у",
          "note": "Указана в списке; на странице указан срок 6 месяцев, требования новой кампании уточни.",
          "source": "https://ct.mtuci.ru/abitur/documents_for_admission/",
          "conditional": false
        },
        {
          "id": "foreign-snils",
          "label": "СНИЛС",
          "note": "Указан в перечне для иностранного поступающего; порядок получения и необходимость на свой год уточни у комиссии.",
          "source": "https://ct.mtuci.ru/abitur/documents_for_admission/",
          "conditional": false
        },
        {
          "id": "foreign-insurance",
          "label": "Копия страхового медицинского полиса",
          "note": "Указана на официальной странице; применимость уточни.",
          "source": "https://ct.mtuci.ru/abitur/documents_for_admission/",
          "conditional": false
        },
        {
          "id": "foreign-inn",
          "label": "ИНН",
          "note": "При наличии.",
          "source": "https://ct.mtuci.ru/abitur/documents_for_admission/",
          "conditional": true
        },
        {
          "id": "foreign-compatriot",
          "label": "Подтверждение статуса соотечественника",
          "note": "Только если используешь право, для которого нужен этот статус.",
          "source": "https://ct.mtuci.ru/abitur/documents_for_admission/",
          "conditional": true
        }
      ]
    },
    {
      "id": "minor",
      "title": "Если поступающему меньше 18 лет",
      "applicability": "По опубликованной странице — для граждан РФ очной формы и иностранных граждан всех форм",
      "note": "Для иных случаев заранее уточни комплект документов законного представителя у комиссии. Отмечай только применимые позиции.",
      "items": [
        {
          "id": "minor-passport",
          "label": "Паспорт законного представителя",
          "note": "В опубликованном списке указаны копии страниц 2, 3 и 5.",
          "source": "https://ct.mtuci.ru/abitur/documents_for_admission/",
          "conditional": false,
          "appliesTo": [
            "rf-fulltime",
            "foreign"
          ]
        },
        {
          "id": "minor-snils",
          "label": "СНИЛС законного представителя",
          "note": "Указан в опубликованном перечне; действующий комплект на новый год уточнить.",
          "source": "https://ct.mtuci.ru/abitur/documents_for_admission/",
          "conditional": false,
          "appliesTo": [
            "rf-fulltime",
            "foreign"
          ]
        },
        {
          "id": "minor-birth-rf",
          "label": "Копия свидетельства о рождении",
          "note": "Для граждан РФ очной формы на официальной странице указан как дополнительный документ, если поступающему нет 18 лет.",
          "source": "https://ct.mtuci.ru/abitur/documents_for_admission/",
          "conditional": true,
          "appliesTo": [
            "rf-fulltime"
          ]
        },
        {
          "id": "minor-birth-foreign",
          "label": "Копия свидетельства о рождении",
          "note": "В перечне иностранных несовершеннолетних указан отдельно.",
          "source": "https://ct.mtuci.ru/abitur/documents_for_admission/",
          "conditional": false,
          "appliesTo": [
            "foreign"
          ]
        },
        {
          "id": "minor-power",
          "label": "Доверенность для несовершеннолетнего",
          "note": "Если подача без представителя либо проживание в Москве/МО без него, когда это применимо. Точные требования и форму уточни.",
          "source": "https://ct.mtuci.ru/abitur/documents_for_admission/",
          "conditional": true,
          "appliesTo": [
            "rf-fulltime",
            "foreign"
          ]
        }
      ]
    },
    {
      "id": "situational",
      "title": "Дополнительные документы · по ситуации",
      "applicability": "Только при наличии обстоятельств или оснований; не требуется всем",
      "note": "Не добавляй эти позиции в готовый комплект по умолчанию. Сверь основания и сроки подтверждения на сайте колледжа.",
      "items": [
        {
          "id": "condition-priority",
          "label": "Документы об особом или преимущественном праве",
          "note": "При наличии такого права; подтверждение и срок подачи определяются применимыми правилами.",
          "source": "https://ct.mtuci.ru/abitur/documents_for_admission/",
          "conditional": true
        },
        {
          "id": "condition-achievements",
          "label": "Документы об индивидуальных достижениях",
          "note": "При наличии и если их учёт предусмотрен правилами.",
          "source": "https://ct.mtuci.ru/abitur/documents_for_admission/",
          "conditional": true
        },
        {
          "id": "condition-change",
          "label": "Документ о смене фамилии или имени",
          "note": "Если данные в документе об образовании отличаются от документа, удостоверяющего личность.",
          "source": "https://ct.mtuci.ru/abitur/documents_for_admission/",
          "conditional": true,
          "appliesTo": [
            "rf-fulltime",
            "foreign"
          ]
        },
        {
          "id": "condition-military",
          "label": "Копия военного приписного документа",
          "note": "В перечне дополнительных документов для иностранных поступающих указана для юношей, состоящих на учёте, при наличии. Для других категорий уточни отдельно.",
          "source": "https://ct.mtuci.ru/abitur/documents_for_admission/",
          "conditional": true,
          "appliesTo": [
            "foreign"
          ]
        },
        {
          "id": "condition-work",
          "label": "Справка с места работы",
          "note": "В дополнительных документах для иностранных поступающих указана при наличии.",
          "source": "https://ct.mtuci.ru/abitur/documents_for_admission/",
          "conditional": true,
          "appliesTo": [
            "foreign"
          ]
        }
      ]
    }
  ],
  "sources": [
    {
      "label": "Официальный перечень документов",
      "url": "https://ct.mtuci.ru/abitur/documents_for_admission/"
    },
    {
      "label": "Правила приёма",
      "url": "https://ct.mtuci.ru/abitur/pravila-priema/"
    },
    {
      "label": "Раздел абитуриента",
      "url": "https://ct.mtuci.ru/abitur/"
    },
    {
      "label": "Основная информация для абитуриента",
      "url": "https://ct.mtuci.ru/abitur/inform-for-abitur/"
    },
    {
      "label": "Контакты приёмной комиссии",
      "url": "https://ct.mtuci.ru/abitur/contacts/"
    }
  ]
};
