# Aynı ağ OpenVINO ile (AMX/bf16 işlemcide PyTorch'tan hızlı)
import sys;sys.path.insert(0,'/home/user/oyun-kaynak/net')
import numpy as np,openvino as ov
from openvino import opset13 as o
def kur(m,sekil=(1,3,215,460),pr='bf16'):
    p=o.parameter(list(sekil),np.float32);x=p;d={k:v.numpy() for k,v in m.state_dict().items()};n=len(m.body)
    for i in range(n):
        w=d[f'body.{i}.weight']
        if w.ndim==4:x=o.add(o.convolution(x,o.constant(w),[1,1],[1,1],[1,1],[1,1]),o.constant(d[f'body.{i}.bias'].reshape(1,-1,1,1)))
        else:x=o.prelu(x,o.constant(w))
    x=o.depth_to_space(x,'depth_first',4)
    return ov.Core().compile_model(ov.Model([x],[p]),'CPU',{'PERFORMANCE_HINT':'THROUGHPUT','INFERENCE_PRECISION_HINT':pr})
