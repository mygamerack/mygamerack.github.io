# Sahne görsellerinin odak noktaları (yüzde: yatay, dikey); listede yoksa orta. Tek tek görsellere bakılarak seçildi
import json
O='''e1086940 22 45|e1091500 66 32|e1145360 50 40|e1174180 74 38|e1245620 50 48|e1593500 53 48|e2050650 16 50|e220 73 38|e292030 70 38|e367520 45 45|e413150 87 70|e489830 73 45|e504230 50 50|e620 58 55|e632470 68 48|e814380 50 62
amongus 48 40|ananta 40 35|apothecary 50 55|arizona 75 45|armatus 62 35|b4b2 55 50|brokensword2 72 60|clutch 65 60|coh 45 60|corpseparty 52 60|danganronpa 62 50|darkheresy 55 50|erosion 80 50|exodus 68 50|fable 72 35|fateextra 55 40|ff7 45 40|graveseasons 52 45|gundam 60 50|humankind2 60 50|inj3 45 30|intothedead 50 55|karia 45 35|lotf2 60 45|megaman 60 50|metro 58 35
muramasa 55 60|outward2 50 50|p4r 55 45|pony2 50 40|roadkings 50 40|s2295170 40 50|s2348250 55 40|s2376260 50 60|s2744160 65 40|s3078150 42 60|s3371050 30 40|s3517740 60 45|s3749580 47 45|saga3 52 50|showa 60 45|sod3 35 40|spyro 62 45|squadron42 50 55|starfinder 48 40|stranger 48 45|stronghold4 52 65|swordfairy 55 45|talos3 55 45|tankrat 55 50|titanquest2 45 40|tomb 53 35|trine6 58 35|tropico7 55 40|usualjune 58 65|windblown 52 50|witchbrook 45 40|witchfire 50 40|wolong2 50 35|yugioh 48 45'''
d={a:[int(x),int(y)] for a,x,y in (s.split() for s in O.replace('\n','|').split('|'))}
json.dump(d,open('odak.json','w'),separators=(',',':'));print(len(d))
