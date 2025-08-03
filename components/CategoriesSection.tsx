import * as motion from "motion/react-client";
import { categories } from "@/lib/data";
import { Badge } from "@/components/ui/badge";
export default function CategoriesSection() {
    const allCategories = categories;
    return (
        <section className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/30">
        <div className="max-w-7xl mx-auto">
            <motion.div
                    initial={{opacity:0, y:20}}
                    whileInView={{opacity:1, y:0}}
                    viewport={{ once: true }}
                    transition={{duration:0.6}}
                    className="text-center mb-16">
                <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-4">Explore Topics</h2>
                <p className="text-lg text-muted-foreground max-w-2xl mx-auto">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nam varius justo neque. Nam dignissim fringilla elementum. Pellentesque habitant morbi tristique senectus et netus et malesuada fames ac turpis egestas. Aliquam mauris augue, dignissim nec ultricies sit amet, ultrices non orci. Ut eget hendrerit sapien, et dapibus turpis. In sagittis consectetur nunc, non finibus mi ornare eget. Ut faucibus ipsum non augue bibendum, vitae ultrices turpis dignissim.</p>
            </motion.div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                {allCategories.map((category, index) => (
                    <motion.div key={category.name}
                                initial={{opacity:0, y:20}}
                                whileInView={{opacity:1, y:0}}
                                viewport={{ once: true }}
                                transition={{duration:0.6,delay: index*0.1}}>
                        <div className="group cursor-pointer">
                            <div className="bg-card rounded-lg p-6 text-center hover:shadow-lg transition-all duration-300 hover:scale-105 border-border/50">
                               <div className="mb-4">
                                  <div className="w-8 h-8 mx-auto text-primary group-hover:scale-110 transition-transform duration-300" dangerouslySetInnerHTML={{__html:category.icon}}></div>
                               </div>
                               <h3 className="font-semibold text-foreground mb-2 group-hove:text-primary transition-colors duration-300">{category.name}</h3>
                               <Badge variant="outline" className="text-xs">{category.count}</Badge>
                            </div>

                        </div>

                    </motion.div>
                ))}
            </div>
        </div>
    </section>
    )
}