import React, { useState, useEffect, useRef } from 'react';
import { DataTable } from 'primereact/datatable';
import { Column } from 'primereact/column';
import { Button } from 'primereact/button';
import { InputNumber } from 'primereact/inputnumber';
import { OverlayPanel } from 'primereact/overlaypanel';
import { ProgressSpinner } from 'primereact/progressspinner';
import { Toast } from 'primereact/toast';
import { fetchArtworks } from '../services/artworkService';
import type { Artwork, APIResponse, SelectionState } from '../types/artwork';

const ArtworkDataTable: React.FC = () => {
  const [artworks, setArtworks] = useState<Artwork[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [totalRecords, setTotalRecords] = useState<number>(0);
  const [selectedArtworks, setSelectedArtworks] = useState<Artwork[]>([]);
  const [selectionState, setSelectionState] = useState<SelectionState>({
    selectedRows: new Set(),
    deselectedRows: new Set()
  });
  const [customSelectCount, setCustomSelectCount] = useState<number | null>(null);
  
  const overlayPanelRef = useRef<OverlayPanel>(null);
  const toastRef = useRef<Toast>(null);
  const rowsPerPage = 12; 

  useEffect(() => {
    loadArtworks(currentPage);
  }, [currentPage]);

  useEffect(() => {
    if (artworks.length > 0) {
      updateSelectedArtworks(artworks);
    }
  }, [artworks, selectionState, customSelectCount, currentPage]);

  const loadArtworks = async (page: number) => {
    try {
      setLoading(true);
      const response: APIResponse = await fetchArtworks(page);
      setArtworks(response.data);
      setTotalRecords(response.pagination.total);
      
      // Update selected artworks based on current selection state
      updateSelectedArtworks(response.data);
    } catch (error) {
      toastRef.current?.show({
        severity: 'error',
        summary: 'Error',
        detail: 'Failed to fetch artworks',
        life: 3000
      });
    } finally {
      setLoading(false);
    }
  };

  const updateSelectedArtworks = (currentPageData: Artwork[]) => {
    if (!currentPageData || currentPageData.length === 0) {
      setSelectedArtworks([]);
      return;
    }
    
    const selected = currentPageData.filter(artwork => {
      // If explicitly deselected, don't include
      if (selectionState.deselectedRows.has(artwork.id)) {
        return false;
      }
     
      if (selectionState.selectedRows.has(artwork.id)) {
        return true;
      }
      // If we have a global selection count and this row should be selected
      return shouldBeSelectedByCount(artwork.id, currentPageData);
    });
    
    setSelectedArtworks(selected);
  };

  const shouldBeSelectedByCount = (artworkId: number, currentPageData?: Artwork[]): boolean => {
    if (customSelectCount === null || customSelectCount === 0) return false;
    
    // Use provided data or fallback to state
    const dataToCheck = currentPageData || artworks;
    const artworkIndex = dataToCheck.findIndex(a => a.id === artworkId);
    
    if (artworkIndex === -1) return false;
    
    // Calculate the global position of this artwork
    const globalIndex = ((currentPage - 1) * rowsPerPage) + artworkIndex;
    
    
    return globalIndex < customSelectCount && !selectionState.deselectedRows.has(artworkId);
  };


  const onSelectionChange = (e: { value: Artwork[] }) => {
    const newSelected = new Set(e.value.map(artwork => artwork.id));
    const currentPageIds = new Set(artworks.map(artwork => artwork.id));
    
    // Clear custom select count when user manually changes selection
    setCustomSelectCount(null);
    
    // Update selection state immutably
    const selectedRows = new Set(selectionState.selectedRows);
    const deselectedRows = new Set(selectionState.deselectedRows);
    
    
    currentPageIds.forEach(id => {
      if (newSelected.has(id)) {
        selectedRows.add(id);
        deselectedRows.delete(id);
      } else {
        deselectedRows.add(id);
        selectedRows.delete(id);
      }
    });
    
    setSelectionState({ selectedRows, deselectedRows });
    setSelectedArtworks(e.value);
  };

  const onPageChange = (event: any) => {
    setCurrentPage(event.page + 1);
  };

  const handleCustomSelect = () => {
    if (customSelectCount && customSelectCount > 0) {
      // Reset selection state and set up custom selection count
      setSelectionState({
        selectedRows: new Set(),
        deselectedRows: new Set()
      });
      
      overlayPanelRef.current?.hide();
      
      toastRef.current?.show({
        severity: 'success',
        summary: 'Selection Updated',
        detail: `Selected first ${customSelectCount} rows`,
        life: 3000
      });
    }
  };


  const headerTemplate = () => {
    return (
      <>
        <Button
          icon="pi pi-chevron-down"
          className="p-button-text p-button-sm"
          onClick={(e) => overlayPanelRef.current?.toggle(e)}
          title="Select custom number of rows"
        />
        <OverlayPanel ref={overlayPanelRef}>
          <div className="p-3">
            <div className="mb-3">
              <label htmlFor="selectCount" className="block mb-2 font-medium">
                Select rows:
              </label>
              <InputNumber
                id="selectCount"
                value={customSelectCount}
                onValueChange={(e) => setCustomSelectCount(e.value || null)}
                placeholder="Enter number of rows"
                min={0}
                max={totalRecords}
                className="w-full"
              />
            </div>
            <Button
              label="Submit"
              onClick={handleCustomSelect}
              className="p-button-sm w-full"
              disabled={!customSelectCount || customSelectCount <= 0}
            />
          </div>
        </OverlayPanel>
      </>
    );
  };

  if (loading && artworks.length === 0) {
    return (
      <div className="flex justify-content-center align-items-center" style={{ height: '400px' }}>
        <ProgressSpinner />
      </div>
    );
  }

  return (
    <div className="p-4">
      <Toast ref={toastRef} />
      <h1 className="artwork-title">Artwork Collection</h1>
      
      <DataTable
        value={artworks}
        selection={selectedArtworks}
        onSelectionChange={onSelectionChange}
        selectionMode="multiple"
        dataKey="id"
        paginator
        rows={rowsPerPage}
        totalRecords={totalRecords}
        lazy
        loading={loading}
        onPage={onPageChange}
        first={(currentPage - 1) * rowsPerPage}
        className="p-datatable-striped"
        tableStyle={{ minWidth: '60rem' }}
      >
        <Column
          selectionMode="multiple"
          headerStyle={{ width: '4rem' }}
        />
        <Column
          headerStyle={{ width: '2rem' }}
          header={headerTemplate()}
          body={() => null}
        />
        <Column 
          field="title" 
          header="Title" 
          style={{ width: '25%' }} 
          body={(rowData: Artwork) => rowData.title || 'Untitled'}
        />
        <Column 
          field="place_of_origin" 
          header="Place of Origin" 
          style={{ width: '15%' }} 
          body={(rowData: Artwork) => rowData.place_of_origin || 'Unknown'}
        />
        <Column 
          field="artist_display" 
          header="Artist" 
          style={{ width: '25%' }} 
          body={(rowData: Artwork) => rowData.artist_display || 'Unknown Artist'}
        />
        <Column 
          field="inscriptions" 
          header="Inscriptions" 
          style={{ width: '15%' }} 
          body={(rowData: Artwork) => rowData.inscriptions || 'None'}
        />
        <Column 
          field="date_start" 
          header="Start Date" 
          style={{ width: '10%' }} 
          body={(rowData: Artwork) => rowData.date_start || 'N/A'}
        />
        <Column 
          field="date_end" 
          header="End Date" 
          style={{ width: '10%' }} 
          body={(rowData: Artwork) => rowData.date_end || 'N/A'}
        />
      </DataTable>
      
      <div className="selected-count mt-3">
        Selected: {selectedArtworks.length} items
      </div>
    </div>
  );
};

export default ArtworkDataTable;