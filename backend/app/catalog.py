from typing import TypedDict


class TitleAuthor(TypedDict):
    title: str
    author: str


class PoemInfo(TypedDict):
    title: str
    poet: str
    memoriter: bool


class UnitSummary(TypedDict):
    id: int
    theme: str
    tagline: str
    month: str
    prose: TitleAuthor
    poem: PoemInfo
    supplementary: TitleAuthor


UNITS: list[UnitSummary] = [
    {
        "id": 1,
        "theme": "Courage & Life",
        "tagline": "Learning to fly by facing fear",
        "month": "June",
        "prose": {"title": "His First Flight", "author": "Liam O'Flaherty"},
        "poem": {"title": "Life", "poet": "Henry Van Dyke", "memoriter": True},
        "supplementary": {"title": "The Tempest", "author": "Charles Lamb"},
    },
    {
        "id": 2,
        "theme": "Humour & Contentment",
        "tagline": "Laughing at chaos, choosing joy",
        "month": "July",
        "prose": {"title": "The Night the Ghost Got In", "author": "James Grover Thurber"},
        "poem": {"title": "The Grumble Family", "poet": "L. M. Montgomery", "memoriter": False},
        "supplementary": {"title": "Zigzag", "author": "Asha Nehemiah"},
    },
    {
        "id": 3,
        "theme": "Women Empowerment",
        "tagline": "Breaking barriers with courage and persistence",
        "month": "August",
        "prose": {
            "title": "Empowered Women Navigating the World",
            "author": "Interview with the All-Women Indian Navy Crew",
        },
        "poem": {"title": "I Am Every Woman", "poet": "Rakhi Nariani Shirke", "memoriter": True},
        "supplementary": {"title": "The Story of Mulan", "author": "Retold from the Chinese legend"},
    },
    {
        "id": 4,
        "theme": "Values & Wisdom",
        "tagline": "Prudence, honesty and respect for the aged",
        "month": "September",
        "prose": {"title": "The Attic", "author": "Satyajit Ray"},
        "poem": {"title": "The Ant and the Cricket", "poet": "Adapted from Aesop's Fables", "memoriter": False},
        "supplementary": {"title": "The Aged Mother", "author": "Matsuo Basho"},
    },
    {
        "id": 5,
        "theme": "Technology & Inclusion",
        "tagline": "Machines serve us — when we use them wisely",
        "month": "October",
        "prose": {"title": "Tech Bloomers", "author": "Article on assistive technology"},
        "poem": {"title": "The Secret of the Machines", "poet": "Rudyard Kipling", "memoriter": True},
        "supplementary": {
            "title": "A Day in 2889 of an American Journalist",
            "author": "Jules Verne",
        },
    },
    {
        "id": 6,
        "theme": "Patriotism & Humanity",
        "tagline": "One earth, one family, one mother tongue",
        "month": "November",
        "prose": {"title": "The Last Lesson", "author": "Alphonse Daudet"},
        "poem": {"title": "No Men Are Foreign", "poet": "James Falconer Kirkup", "memoriter": True},
        "supplementary": {"title": "The Little Hero of Holland", "author": "Mary Mapes Dodge"},
    },
    {
        "id": 7,
        "theme": "Investigations & Mystery",
        "tagline": "Looking closely, thinking clearly",
        "month": "December",
        "prose": {"title": "The Dying Detective", "author": "Arthur Conan Doyle"},
        "poem": {"title": "The House on Elm Street", "poet": "Nadia Bush", "memoriter": False},
        "supplementary": {"title": "A Dilemma", "author": "Silas Weir Mitchell"},
    },
]

EXAM_BLUEPRINT = [
    {"part": "I", "questions": "Q1–Q14", "pick": "All 14 compulsory", "marksPerQuestion": 1, "totalMarks": 14},
    {"part": "II", "questions": "Q15–Q28", "pick": "Any 10 of 14", "marksPerQuestion": 2, "totalMarks": 20},
    {"part": "III", "questions": "Q29–Q45", "pick": "Any 10 of 17", "marksPerQuestion": 5, "totalMarks": 50},
    {"part": "IV", "questions": "Q46–Q47", "pick": "Both compulsory", "marksPerQuestion": 8, "totalMarks": 16},
]
