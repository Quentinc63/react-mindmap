import { useState, useCallback } from 'react';
import { ReactFlow, applyNodeChanges, applyEdgeChanges, addEdge, Handle, Position } from '@xyflow/react';
import '@xyflow/react/dist/style.css';

const initialNodes = [
  { id: "1", type: "mindmap", position: { x: 400, y: 200 }, data: { label: "Poissonnier", description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit." } },
  { id: "2", type: "demarches", position: { x: 250, y: 100 }, data: { label: "Idée 1", description: "Lorem ipsum dolor sit amet." } },
  { id: "3", type: "demarches", position: { x: 400, y: 50 }, data: { label: "Idée 2", description: "Lorem ipsum dolor sit amet." } },
  { id: "4", type: "demarches", position: { x: 550, y: 100 }, data: { label: "Idée 3", description: "Lorem ipsum dolor sit amet." } },
  { id: "8", type: "demarches", position: { x: 550, y: 100 }, data: { label: "Idée 3", description: "Lorem ipsum dolor sit amet." } },
  { id: "9", type: "demarches", position: { x: 550, y: 100 }, data: { label: "Idée 3", description: "Lorem ipsum dolor sit amet." } },
  { id: "5", type: "taches", position: { x: 250, y: 250 }, data: { label: "Tâche 1", description: "Lorem ipsum dolor sit amet." } },
  { id: "6", type: "taches", position: { x: 400, y: 300 }, data: { label: "Tâche 2", description: "Lorem ipsum dolor sit amet." } },
  { id: "7", type: "taches", position: { x: 550, y: 250 }, data: { label: "Tâche 3", description: "Lorem ipsum dolor sit amet." } },
];

const initialEdges = [
  { id: "e1-2", source: "1", target: "2" },
  { id: "e1-3", source: "1", target: "3" },
  { id: "e1-4", source: "1", target: "4" },
  { id: "e2-5", source: "2", target: "5" },
  { id: "e3-6", source: "3", target: "6" },
  { id: "e4-7", source: "4", target: "7" },
  { id: "e1-8", source: "1", target: "8" },
  { id: "e1-9", source: "1", target: "9" },
];

const MindMapNode = ({ data }) => (
  <div style={{
    padding: 20,
    width: 120,
    height: 120,
    backgroundColor: "#2D1E2F",
    color: "#FFFFFF",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 5,
    fontWeight: "bold",
    textAlign: "center",
  }}>
    <Handle
      type="source"
      position={Position.Top}
      style={{ top: '50%', left: '50%', transform: 'translate(-50%, -50%)', opacity: 0 }}
    />
    <div>{data.label}</div>
    <div style={{ fontWeight: "normal", fontSize: 12, marginTop: 5 }}>{data.description}</div>
    <button
      type="button"
      className="btn btn-primary btn-sm"
      data-bs-toggle="modal"
      data-bs-target="#addDemarcheModal"
      style={{ backgroundColor: 'transparent', border: 'none', color: '#fff', fontSize: 18, marginTop: 2 }}
    >
      +
    </button>
  </div>
);

const DemarchesNode = ({ data }) => (
  <div style={{
    padding: 15,
    width: 160,
    minHeight: 70,
    backgroundColor: "#F72C25",
    color: "#FFFFFF",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 8,
    fontWeight: "bold",
    textAlign: "center",
  }}>
    <Handle
      type="target"
      position={Position.Top}
      style={{ top: '50%', left: '50%', transform: 'translate(-50%, -50%)', opacity: 0 }}
    />
    <Handle
      type="source"
      position={Position.Top}
      style={{ top: '50%', left: '50%', transform: 'translate(-50%, -50%)', opacity: 0 }}
    />
    <div>{data.label}</div>
    <div style={{ fontWeight: "normal", fontSize: 12, marginTop: 5 }}>{data.description}</div>
  </div>
);

const TachesNode = ({ data }) => (
  <div style={{
    width: 100,
    height: 100,
    backgroundColor: "#F7B32B",
    color: "#FFFFFF",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    borderRadius: "50%",
    fontWeight: "bold",
    textAlign: "center",
    padding: 10,
  }}>
    <Handle
      type="target"
      position={Position.Top}
      style={{ top: '50%', left: '50%', transform: 'translate(-50%, -50%)', opacity: 0 }}
    />
    <div>{data.label}</div>
    <div style={{ fontWeight: "normal", fontSize: 10, marginTop: 5 }}>{data.description}</div>
  </div>
);

const nodeTypes = {
  mindmap: MindMapNode,
  demarches: DemarchesNode,
  taches: TachesNode,
};

export default function App() {
  const [nodes, setNodes] = useState(initialNodes);
  const [edges, setEdges] = useState(initialEdges);
  const [newLabel, setNewLabel] = useState("");

  const onNodesChange = useCallback(
    (changes) => setNodes((nodesSnapshot) => applyNodeChanges(changes, nodesSnapshot)),
    [],
  );

  const onEdgesChange = useCallback(
    (changes) => setEdges((edgesSnapshot) => applyEdgeChanges(changes, edgesSnapshot)),
    [],
  );

  const onConnect = useCallback(
    (params) => setEdges((edgesSnapshot) => addEdge(params, edgesSnapshot)),
    [],
  );

  const handleAddDemarche = () => {
    if (!newLabel.trim()) return;

    const newId = (nodes.length + 1).toString();

    const newNode = {
      id: newId,
      type: "demarches",
      position: { x: 400, y: 300 },
      data: { label: newLabel, description: "Nouvelle démarche" },
    };
    setNodes((nds) => [...nds, newNode]);
    setEdges((eds) => [
      ...eds,
      { id: `e1-${newId}`, source: "1", target: newId }
    ]);
    setNewLabel("");
    const modalEl = document.getElementById('addDemarcheModal');
    const modal = window.bootstrap.Modal.getInstance(modalEl);
    modal.hide();
  };
  return (
    <div style={{ width: '100vw', height: '100vh', backgroundColor: '#f5f5f5' }}>
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        nodeTypes={nodeTypes}
        fitView
        defaultEdgeOptions={{
          type: 'straight',
          animated: false,
          style: { stroke: '#F7B32B', strokeWidth: 3 },
        }}
      />
      {/* momomodal */}
      <div className="modal fade" id="addDemarcheModal" tabIndex="-1" aria-labelledby="addDemarcheModalLabel" aria-hidden="true">
        <div className="modal-dialog">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title" id="addDemarcheModalLabel">Ajouter une démarche</h5>
              <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
            </div>
            <div className="modal-body">
              <input
                type="text"
                className="form-control"
                placeholder="Nom de la démarche"
                value={newLabel}
                onChange={(e) => setNewLabel(e.target.value)}
              />
            </div>
            <div className="modal-footer">
              <button type="button" className="btn btn-secondary btn-sm" data-bs-dismiss="modal">Annuler</button>
              <button type="button" className="btn btn-primary btn-sm" onClick={handleAddDemarche}>Ajouter</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
