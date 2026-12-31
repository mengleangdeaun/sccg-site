import { Metadata } from "next"
import { ArrowRightUpIcon } from "@solar-icons/react/linear"
import { Container, PageHeader, SectionHeading } from "@/components/page-header"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"

// Export the metadata for the Careers page
export const metadata: Metadata = {
  title: "Careers & Opportunities",
  description: "Join our team at SCC Group. We build human capital through structured hiring, intensive onboarding, and performance-based promotion.",
  openGraph: {
    title: "Join Our Team | SCC Group",
    description: "Explore career opportunities across our departments. We build human capital through structured hiring and performance-based promotion.",
    url: "https://www.scc-group.asia/careers",
  }
};

interface DepartmentMission {
  id: string;
  dept: string;
  en: string;
  kh: string;
}

const mandates: DepartmentMission[] = [
  {
    id: "01",
    dept: "Human Resources",
    en: "To attract, develop, and retain talented people who drive our company’s growth and success.",
    kh: "ដើម្បីទាក់ទាញ អភិវឌ្ឈ និងរក្សាទុកបុគ្គលិកដែលមានសមត្ថភាព ដើម្បីជំរុញភាពរីកចំរើន និងជោគជ័យរបស់ក្រុមហ៊ុន។",
  },
  {
    id: "02",
    dept: "Admin Operations",
    en: "We serve with care, manage with system, and support with heart.",
    kh: "យើងបម្រើដោយការយកចិត្តទុកដាក់ គ្រប់គ្រងដោយប្រព័ន្ធ និងគាំទ្រដោយបេះដូង។",
  },
  {
    id: "03",
    dept: "Marketing",
    en: "To drive business growth through bold creativity, smart digital engagement, and marketing innovation that sets new benchmarks in our industry.",
    kh: "ដើម្បីជំរុញអាជីវកម្មឲ្យរីកចម្រើន តាមរយៈសិល្បៈនៃការច្នៃប្រឌិតដ៏មានឥទ្ធិពល ជាមួយការចូលរួមក្នុងឌីជីជលដ៏ឆ្លាតវៃ និងការច្នៃប្រឌិតផ្នែកទីផ្សារ ដែលបង្កើតស្តង់ដាថ្មីក្នុងវិស័យការងាររបស់យើង។",
  },
  {
    id: "04",
    dept: "Product Intelligence",
    en: "To be the knowledge hub of the company by deeply understanding every product, educating our customers, and empowering our teams with the right insights to succeed.",
    kh: "ជាបណ្តុំចំណេះដឹងរបស់ក្រុមហ៊ុន ដោយយល់ដឹងស៊ីជំរៅអំពីផលិតផលទាំងអស់ ផ្តល់កាណែនំាប្រឹក្សាដល់អតិថិជន និងបង្កើនសមត្ថភាពក្រុមការងាររបស់យើងជាមួយនឹងចំណេះដឹងត្រឹមត្រូវដើម្បីទទួលបានជោគជ័យ។",
  },
  {
    id: "05",
    dept: "Supply & Logistics",
    en: "To be the final touchpoint that leaves a lasting impression—ensuring each delivery reflects our dedication to care, quality, and customer satisfaction.",
    kh: "ដើម្បីជាការបញ្ចប់ការងារ ដែលផ្ដល់អារម្មណ៍ល្អចំពោះអតិថិជន ដោយធានាថាការដឹកជញ្ជូននីមួយៗបង្ហាញពីការយកចិត្តទុកដាក់ ប្រុងប្រយ័ត្នពីគុណភាពលើផលិតផល និងការពេញចិត្តរបស់អតិថិជន។",
  },
  {
    id: "06",
    dept: "Commercial Sales",
    en: "We listen first, solve fast, and offer products/services that solve clients problems.",
    kh: "យើងស្តាប់ជាមុនសិន បន្ទាប់មកដោះស្រាយយ៉ាងរហ័ស និងផ្ដល់នូវផលិតផល/សេវាកម្មដែលដោះស្រាយបញ្ហារបស់អតិថិជន។",
  },
  {
    id: "07",
    dept: "Warehouse Inventory",
    en: "To manage and maintain inventory with accuracy, efficiency, and accountability.",
    kh: "ដើម្បីគ្រប់គ្រងនិងរក្សាសារពើភ័ណ្ឌ គឺគ្រប់គ្រងយ៉ាងសកម្ម និងទ្រទ្រង់បរិមាណត្រឹមត្រូវនៃស្ដុក(ផលិតផល និងសម្ភារៈ) ជាមួយនឹងភាពត្រឹមត្រូវ ប្រសិទ្ធភាព និង ការទទួលខុសត្រូវ។",
  },
  {
    id: "08",
    dept: "Creative Department",
    en: "Our mission is to bring ideas to life with speed, style, and storytelling that inspires.",
    kh: "បេសកកម្មរបស់យើងគឺដើម្បីពាំនាំគំនិតឲ្យក្លាយទៅជាការពិត ដោយភាពរហ័ស មានបច្ចេកទេស និងរឿងរ៉ាវដែលបំផុសគំនិតល្អៗ។",
  },
  {
    id: "09",
    dept: "Customer Service",
    en: "To provide a seamless, personalized, and exceptional service experience that reflects the premium quality of our brand and exceeds the expectations of every valued customer.",
    kh: "ផ្តល់ជូនបទពិសោធន៍សេវាកម្មដ៏រលូន ភាពផ្ទាល់ខ្លួន និងល្អឥតខ្ចោះដែលឆ្លុះបង្ហាញពីគុណភាពស្តង់ដារកម្រិតខ្ពស់នៃកេរ្តិ៍ឈ្មោះក្រុមហ៊ុនរបស់យើង និងលើសពីការរំពឹងទុករបស់អតិថិជនគ្រប់រូប។",
  },
];

const careersUrl = "https://hr.scc-group.asia/careers"

export default function CareersPage() {
  return (
    <Container className="pt-10 pb-20">
      <PageHeader
        title="Join our team"
        description="We build human capital through structured hiring, intensive onboarding, and performance-based promotion."
      />

      <section className="mb-16">
        <SectionHeading title="Departmental missions" />
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {mandates.map((item) => (
            <Card key={item.id}>
              <CardContent className="flex h-full flex-col">
                <h3 className="text-base font-semibold">{item.dept}</h3>
                <p className="mt-2 mb-5">{item.en}</p>
                <p
                  lang="km"
                  className="mt-auto border-t pt-4 text-muted-foreground"
                >
                  {item.kh}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <Card>
        <CardContent className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
          <div>
            <h2 className="text-xl font-semibold">Interesting opportunity</h2>
            <p className="mt-1 text-muted-foreground">
              View open vacancies and submit dossiers directly through our
              recruitment platform.
            </p>
          </div>
          <Button asChild size="lg" className="self-start md:self-auto">
            <a href={careersUrl} target="_blank" rel="noopener noreferrer">
              Explore our careers
              <ArrowRightUpIcon aria-hidden />
            </a>
          </Button>
        </CardContent>
      </Card>
    </Container>
  )
}
