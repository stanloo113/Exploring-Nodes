# Graph & Data Structures used by API

from pydantic import BaseModel, Field

NodeID = str| int

class GraphNode(BaseModel):
    node_id : NodeID

    # x & y --> coords on canvas
    x: float = Field(allow_inf_nan=False)
    y: float = Field(allow_inf_nan=False)

class GraphEdge(BaseModel):
    from_node: NodeID = Field(alias="from")
    to_node: NodeID = Field(alias="to")

    # for weighted graphs
    weight: float = Field(default=1.0, ge=0, allow_inf_nan=False)

class GraphData(BaseModel):

    nodes: list[GraphNode]
    edges: list[GraphEdge]